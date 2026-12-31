---
title: "Turn Any Picture into a Multicolour Keychain"
description: "Keychain Generator is my free Windows app that turns a picture into a multicolour keychain, saved as a file that is ready to slice and print."
pillar: print
cover_alt: "Two views of the same Stitch keychain: the 3D preview in the app on the left, and the printed keychain with a blue clip on the right"
---

# Turn Any Picture into a Multicolour Keychain

A picture is flat, and a keychain isn't. To print one in several colours, you have to cut out the character, give every colour its own solid shape and add a place for the key ring. That is a lot of work for something so small.

I made a free Windows app that does those steps for you, called Keychain Generator. This post shows how to go from a picture to a file you can print, and what to do when you have more colours than your printer can hold.

<iframe
  src="https://www.youtube.com/embed/wB60OrMJ_Os"
  title="Video tutorial for Keychain Generator"
  style="width: 100%; aspect-ratio: 16 / 9; border: 0;"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  allowfullscreen
  loading="lazy">
</iframe>

## What you need

- **A 64-bit Windows PC.** A graphics card that supports DirectX 12 makes it faster to remove the background, but the app also works without one.
- **[Keychain Generator, on GitHub](https://github.com/bentay85/keychain-generator)**. It is free and open source. The first start downloads about 365 MB.
- **A 3D printer.** I use a Snapmaker U1, which has four toolheads and can hold four colours at once. Printers with one nozzle work too.
- **Snapmaker Orca**, the slicer. This is the program that prepares a model for your printer.
- **A picture** with flat colours and bold outlines, such as a logo or a cartoon. Mine is a [picture of Stitch from DragoArt](https://dragoart.com/tut/how-to-draw-stitch-216).

## How it works

The app finds the main colours in your picture and changes every pixel to the closest one. Each colour then becomes a solid shape. The shapes fit together like a jigsaw on top of a backing in a single colour.

The result is saved as a 3MF, a project file that holds the model along with the printer and filament settings. The app takes those settings from a template, which is an ordinary project saved from Orca. One for the U1 is included.

### More colours than toolheads

On the U1, the first four colours print side by side. Any colour after that is raised: it prints on top of the others, after the printer has paused for you to change the filament.

| Colours on a U1 | What happens |
| --- | --- |
| Up to 4 | No pause |
| 5 to 8 | One pause |
| More than 8 | Another pause for every four colours, each set one step higher |

My Stitch has five colours. White is the fifth, so his teeth and the highlights in his eyes stand out slightly from the rest.

With a single nozzle, the first colour prints flat, and there is a pause before each of the others.

## Step 1: Install the app

1. Download `KeychainGenerator.exe` from the [latest release on GitHub](https://github.com/bentay85/keychain-generator/releases/latest) and put it in an empty folder of its own.
2. Open it. The app isn't signed, so Windows may warn you about an unknown publisher. If you are happy to go on, choose **More info**, then **Run anyway**.
3. Click **Download** and wait for it to finish.
4. Click **Start Keychain Generator**.

If you prefer, you can run it from the source code instead. The [instructions are on GitHub](https://github.com/bentay85/keychain-generator#option-2-run-from-source).

## Step 2: Prepare the picture

1. Choose your printer under **Template**.
2. Click **Load Image**, or drag a picture into the window.
3. Click **Remove Background**. The parts that will be removed turn dim.
4. Check that nothing is missing. In the video, part of Stitch's eye was removed by mistake. To bring something back, click **Eraser**, hold `Ctrl` and paint over it.
5. Set the size. Mine is 70 mm high.
6. Click **Crop and Resize**.

For larger mistakes, try the **Magic Wand**. It selects a whole shape at once, so one click erases it, and holding `Ctrl` while you click adds it back.

## Step 3: Choose the colours

1. Click **Detect Colours**. The app looks for as many colours as your printer has toolheads.
2. If one is missing, click **Pick Colour on Image**, then click that colour in the picture. This is how I added the white.
3. Put small details last in the list, because the last colours are the ones that are raised.
4. Click **Match Colours**. The picture now shows what will print.

The app warns you if any details are thinner than your nozzle. Point at the warning to see them outlined in red.

## Step 4: Finish the keychain

1. Choose the **Backing colour** and the **Tab colour**. I used black for both.
2. Click **Place Hole** and drag the hole to where you want the key ring.
3. Click **3D** to see the finished keychain. Move the slider below it to look inside, layer by layer.
4. Click **Generate and Save 3MF**.

The edges are slightly rounded by default. To change that, click **Advanced settings**. You can choose a fillet, which is a round edge, or a bevel, which is a sloped one, and set the size for the top and the bottom separately.

## Step 5: Load the filament and print

{% include image.html name="keychain-filament-guide" figure=true alt="Keychain Generator with a finished Stitch keychain in 3D. The filament guide on the left shows four colours at the start, and white in toolhead 1 from layer 21" caption="The filament guide. The yellow frame marks the filament to change." %}

After saving, the app shows a filament guide. It tells you what to load in each toolhead at the start, and what to change at each pause.

1. Load the filaments shown under **Start**.
2. Open the 3MF in Snapmaker Orca, slice it and print it.
3. When the printer pauses, change the filament that the guide marks, then continue.

For my Stitch, that means starting with dark blue, black, pink and light blue. Before layer 21, the printer pauses and I swap the dark blue for white.

> **Note:** The pause belongs to a layer. If you change the layer height in the slicer, check in its preview that the pause is still in the right place.

## Using another printer

1. In Snapmaker Orca, set up a project for your printer and filament, and save it as a 3MF.
2. Copy that file into the `template` folder next to the app.
3. Restart the app and choose it under **Template**.

The app reads the size of the bed, the number of toolheads and the nozzle size from that file. Start with a small keychain to check that everything works.

## The result

The printed Stitch is in the picture at the top of this post, next to the 3D preview. The blues and the pink look a little different from the screen, because the real colours come from the filament you load.

There are some limits to know about:

- **Fine lines can get lost.** The app found 26 details in my picture that were thinner than the 0.4 mm nozzle. A larger keychain or thicker lines help.
- **Photos don't suit it well.** Light and shadow count as separate colours, so a photo prints in patches.
- **You have to be there for the pause.** With more colours than toolheads, the printer waits until you change the filament.

Stitch is a Disney character. If you want to sell yours, use a picture you have the rights to.

**Next:** If you would rather print a whole figure, read about [two ways to print multicolour figures]({{ '/2026/12/25/multicolour-figures.html' | relative_url }}).
