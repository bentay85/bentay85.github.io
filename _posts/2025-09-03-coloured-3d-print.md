---
title: "Turn an Image into a Coloured 3D Print"
description: "From a single picture to a multicolour 3D print, with far less manual painting."
pillar: print
cover_alt: "Illustration of a flat picture turning into a colourful 3D printed figure"
---

# Turn an Image into a Coloured 3D Print

Painting a 3D model by hand in a slicer takes a long time. This workflow lets AI do most of it: you start with a picture, turn it into a textured 3D model, and carry the colours all the way through to the printer. Some touch-up is still needed, but far less than painting the whole model yourself.

## What you need

- **An image** of the object you want to print. A photo or an AI-generated picture both work.
- **[Hitem3D](https://hitem3d.ai/)** to turn the image into a 3D model. It is a paid service, but I got 100 free credits, enough for two high-resolution textured models.
- **Meshmixer** to simplify and repair the model.
- **Blender** to transfer the colours.
- **Bambu Studio** and a multicolour printer. My six-colour model needed two AMS units. With one AMS, reduce it to four colours.

## How it works

An AI-generated model stores its colours in a separate image called a texture. The trick is to "bake" that texture into the model itself, as vertex colours, which Bambu Studio can read and match to your filaments.

{% include image.html name="coloured-print-source" figure=true alt="Eight-step workflow from an AI-generated unicorn image to a textured 3D model, cleaned up, reduced to six colours and sliced with tree supports" caption="The full workflow, from the first image to the sliced model." %}

## Step 1: Generate the 3D model

Upload your image to Hitem3D and generate a model with textures switched on. I used the 1536 resolution setting and downloaded the result as an OBJ file. You can [view the model I generated](https://hitem3d.ai/share/3d-models-generator/a/Q8A3DFD).

## Step 2: Simplify and repair it in Meshmixer

The generated model is far more detailed than a print needs, which slows down every later step.

1. Import the model and press `Ctrl+A` to select all of it.
2. Click `Edit` → `Reduce`. I went down to 2,000 triangles and still kept good detail.
3. Clear the selection, then click `Edit` → `Close Cracks`. This closes gaps so the model is watertight.
4. Press `Ctrl+A` again, then click `Edit` → `Remesh` and keep the default settings.
5. Export the cleaned model as an OBJ file.

## Step 3: Bake the colours in Blender

1. Delete the default cube and import your model. If it looks white, turn on Viewport Shading (top-right corner, above the axes) to see the texture.
2. Select the model and open **Object Data Properties** (the green inverted triangle). Add a new **Color Attribute** with Domain set to **Vertex** and Data Type set to **Color**.
3. Open the **Render** tab (the camera icon) and switch the render engine to **Cycles**.
4. Under **Bake**, set Bake Type to **Diffuse**, Influence to **Color** only, and the output to **Active Color Attribute**. Click **Bake**.
5. Export as OBJ and make sure **Colors** is ticked under Geometry.

## Step 4: Import it into Bambu Studio

1. Before importing, remove all the filament colours except one.
2. Drag the OBJ file into Bambu Studio. A dialog matches the model's vertex colours to filament colours. Set it to 16 colours and click **OK**.
3. Confirm the scale change to millimetres.
4. Click **Lay the Model on Face** and select the area under the feet. Adjust the size if you need to.

## Step 5: Reduce the number of colours

1. Remove the one colour that was there before the import.
2. Merge similar colours using the three-dot menu beside each filament. I ended up with six.

## Step 6: Touch up and slice

1. Use the **Color Painting Tool** to fix any areas that came out wrong.
2. Slice once without supports to check how the model will look.
3. Turn on supports and slice again. Your model is ready to print.

## The result

You get a multicolour model that is ready to print, with only a little painting done by hand. If you want to see how it looks partway through, [download my 3MF file](https://drive.google.com/file/d/1kBMX5wLk9RgF2R-EVYFewbJIpwlKUE5u/view?usp=drive_link). I saved it after merging the colours and before any manual painting.
