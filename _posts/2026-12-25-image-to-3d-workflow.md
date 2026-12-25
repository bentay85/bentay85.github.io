---
title: "Turn One Image into a Print-Ready 3D Model with ComfyUI"
description: "A free ComfyUI workflow, plus my custom nodes, that turns one picture into a textured, watertight 3D model on your own PC."
pillar: print
cover_alt: "Illustration of a flat picture passing through three machines and becoming a detailed 3D printed cottage"
---

# Turn One Image into a Print-Ready 3D Model with ComfyUI

AI can now turn a single picture into a detailed 3D model. The catch is that these models are made to be looked at, not printed. They often have small holes and broken surfaces that confuse a slicer, the program that prepares a model for your printer.

I built a workflow that goes from one image to a textured, watertight model, and wrote a few custom nodes to fill the gaps. It all runs on your own PC, with no credits to buy.

<iframe
  src="https://www.youtube.com/embed/pjwIIHXkeQU"
  title="Video of the image to 3D workflow"
  style="display: block; width: 100%; max-width: 360px; aspect-ratio: 9 / 16; margin: 0 auto; border: 0;"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  allowfullscreen
  loading="lazy">
</iframe>

## What you need

- **An NVIDIA graphics card.** Mine is a Zotac Gaming GeForce RTX 4060 Ti 16GB AMP, with 16 GB of graphics memory. I haven't tested a smaller one.
- **32 GB of RAM** should be more than enough. My PC has 64 GB.
- **ComfyUI 0.48.0 or newer.** Older versions don't include all the nodes this workflow uses. If yours needs a fresh start, see [how I migrated to a clean ComfyUI install]({{ '/2026/01/21/comfyui.html' | relative_url }}).
- **[My ComfyUI-3DPrintNodes](https://github.com/bentay85/ComfyUI-3DPrintNodes).** The workflow file is included. It is also [on Civitai](https://civitai.com/models/3080314/image-to-3d-pixal3d-direct3d-v3-ultratex), which may ask you to sign in.
- **About 24 GB of free disk space** for the AI models.
- **A picture** with one clear subject.

> **Warning:** The models have their own licences. The texture stage is built on FLUX.2 Klein, which uses a non-commercial licence, so read it before you sell anything made with this workflow.

## How it works

No single AI model does everything well, so the workflow passes your picture along a chain. Each stage improves on the one before.

| Stage | What it does |
| --- | --- |
| BiRefNet | Removes the background |
| MoGe | Estimates the camera's field of view and the direction each surface faces |
| Pixal3D | Builds a rough 3D shape |
| Direct3D-V3 | Refines the rough shape into fine detail |
| Remesh, Decimate and Clean Mesh | Make the model solid, reduce it to about 700,000 triangles and repair it |
| UltraTex | Paints the model from six sides, using your picture as the reference |

The six painted views are then combined into one texture, the image that wraps around the model to give it colour.

### What my custom nodes add

A node is one block in a ComfyUI workflow. My pack has five. Three are already part of this workflow:

- **Crop Image to Mask (Native Size)** crops to the subject without shrinking the picture, so every stage sees the same framing.
- **Pixal3D Camera Info** works out where Pixal3D's camera was, so the texture lines up with the model.
- **Clean Mesh (Make Watertight)** closes holes and repairs bad edges, so a slicer sees a solid object.

The other two save files for your slicer, and you add the one you need in step 4:

- **Save Mesh as STL** saves the shape only, for single-colour prints.
- **Save Mesh as OBJ (Experimental)** saves the shape with a limited set of colours, for multicolour prints.

Clean Mesh is the one that matters most for printing. In the run I timed for this post, 506 bad edges were left after the earlier steps. Clean Mesh brought that down to zero.

## Step 1: Install the custom nodes

Open a terminal in your ComfyUI folder, the one that contains `main.py`. Activate ComfyUI's Python environment, then run:

```powershell
git clone https://github.com/bentay85/ComfyUI-3DPrintNodes custom_nodes/ComfyUI-3DPrintNodes
uv pip install -r custom_nodes/ComfyUI-3DPrintNodes/requirements.txt
```

If you don't use uv, replace `uv pip` with `python -m pip`. Restart ComfyUI when it finishes.

## Step 2: Open the workflow and download the models

1. Find `pixal3d-direct3d-ultratex.json` in `custom_nodes/ComfyUI-3DPrintNodes/workflows` and drag it onto the ComfyUI canvas.
2. Find the note called **Note: Model Links**. It lists every model with a download link and the folder it belongs in.
3. Download the models, but skip any marked "not loaded by this graph". You can also skip the 1536 model for now.

## Step 3: Choose your picture and run it

1. Pick your picture in the **Load Image** node.
2. If the picture already has a transparent background, set **Switch: Remove background** to off. Otherwise leave it on.
3. Click **Run**.

Previews along the way show the rough shape, the refined shape and the final mesh. If the rough shape is already wrong, stop there and try another picture.

The finished model is saved as a GLB file in ComfyUI's `output/3d` folder, with its texture beside it as a PNG.

## Step 4: Save a file for your slicer

The workflow finishes with a GLB file, which is good for viewing. For printing, add one of my save nodes:

- **For one colour:** add **Save Mesh as STL** and connect it to the output of **Clean Mesh**.
- **For several colours:** add **Save Mesh as OBJ** and connect it to the output of **Apply Texture to Mesh**. Set `max_colors` to the number of filaments you will print with.

Both nodes stand the model upright for the slicer. They also scale its longest side to 100 mm, which you can change with `size_mm`.

The OBJ comes with a small `.mtl` file that holds the colours. Keep the two together.

## Settings worth knowing

- **Small details are missing:** set `drop_small_components` to 0 in the **Remesh Mesh** node. It normally removes small floating pieces, but it can remove real details too.
- **The model is a bust, or is cut off at the bottom:** lower `sign_mode.fill` in **Remesh Mesh** from 20 to about 5. At 20, the open base stayed open and I got a paper-thin shell.
- **You have a fast graphics card:** turn on the 1536 stage for more detail. Select its three bypassed nodes, press `Ctrl+B`, and set the **Remesh Mesh** resolution to 1536. I left this stage off because it is slow. The 1024 stage already takes about half of the total time.
- **You want to start smaller:** I wouldn't. Direct3D-V3 also has a 512 version, but it removed details that were already in the rough shape.

## The result

One picture goes in, and a textured, watertight model comes out, ready for a slicer. You no longer need a separate program to repair it.

On my RTX 4060 Ti, one full run took just under five minutes with the default settings. These were the main AI steps:

| Step | Time |
| --- | --- |
| Pixal3D rough shape (two passes) | About 9 seconds |
| Direct3D-V3 fine detail at 1024 | 2 minutes 17 seconds |
| UltraTex painting | 15 seconds |
| **Whole run** | **4 minutes 52 seconds** |

The rest of the time goes on loading models, preparing the picture, repairing the mesh and building the texture. The finished model had 698,068 triangles.

It does have limits:

- **The AI guesses what it can't see.** The back and underside are invented, so check them before you print.
- **Watertight doesn't mean easy to print.** Thin parts and overhangs still need supports, or a larger size.
- **Colour export is experimental.** Check the colours in your slicer first.
- **Busts are still tricky.** Pixal3D tends to build them as thin, open shells, which gives the next stage a poor start.

If you find a problem, please [open an issue on GitHub](https://github.com/bentay85/ComfyUI-3DPrintNodes/issues).

**Next:** For another way to do this, using an online service and Blender, read [how I turned an image into a coloured 3D print]({{ '/2025/09/03/coloured-3d-print.html' | relative_url }}).
