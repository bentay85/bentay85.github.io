---
title: "Meet the Meeps: My Daughter's First 3D Designs in Tinkercad"
description: "How my daughter designs her own figurines in Tinkercad, and how I print them with their colours intact."
pillar: print
cover_alt: "Three yellow 3D printed Meeps on a wooden desk: a round one with orange feet, a chunky one with big white eyes and a pointy one"
---

# Meet the Meeps: My Daughter's First 3D Designs in Tinkercad

My daughter has been learning to use Tinkercad, and she has already come up with her own line of figurines. She calls them Meeps.

She does the designing and I do the printing. This post shows how a Meep gets from her screen to our desk, with all its colours intact and no painting in the slicer, the program that prepares a model for the printer.

## What you need

- **[Tinkercad](https://www.tinkercad.com/)**, a free 3D design tool that runs in a web browser. Younger children need a parent's approval to open an account.
- **Snapmaker Orca**, the free slicer for Snapmaker printers.
- **A multicolour 3D printer.** The Meeps use four colours: yellow, orange, black and white.

## How it works

In Tinkercad, you build things by dragging simple shapes onto a grid, then stretching, turning and joining them. That makes it a good first 3D design tool. Look closely at the Meeps and you can see the shapes: a ball, a cube, half an egg.

Each shape has its own colour. The file type you export decides whether those colours survive:

| File type | Keeps the colours? |
| --- | --- |
| STL | No, it holds the shape only |
| OBJ | Yes, the colours come in a small file alongside it |

So the trick is simple: export as OBJ.

## Step 1: Design a Meep

Every Meep starts with a body. The rest is a face and a few extras:

1. Drag in a shape for the body and make it yellow.
2. Add two eyes and a small orange beak.
3. Add feet, wings or an eggshell if this Meep needs them.
4. Select all the parts and group them, so they stay together.

> **Note:** If everything turns one colour when you group it, click the colour of the grouped shape and tick **Multicolor**.

## Step 2: Export it as an OBJ

1. Click **Export** in the top-right corner.
2. Choose **.OBJ**. Tinkercad downloads a zip file.
3. Extract the zip file. Keep the files inside it together, because the colours are stored separately from the shape.

## Step 3: Import it into Snapmaker Orca

1. Import the OBJ file straight into Snapmaker Orca. The colours come with it.
2. Check that each colour is matched to the right filament.
3. Slice the model and print it.

## The result

{% include image.html name="meeps-lineup" figure=true alt="Five yellow 3D printed Meeps in a row: one hatching from a white egg, a round one with wings, a chunky one with big white eyes, a pointy one and a cube" caption="The Meeps so far." %}

There are five Meeps so far: one hatching from its egg, a round one with wings, a chunky one with big eyes, a pointy one and a cube. Each has its own personality, and they all clearly belong to the same family.

The path from idea to toy is short. She doesn't have to learn the slicer, and I don't have to recolour anything. She can think of a new Meep, build it and then hold it in her hand.

**Next:** To start from a picture instead of a blank grid, read [how to turn one image into a print-ready 3D model]({{ '/2026/12/25/image-to-3d-workflow.html' | relative_url }}).
