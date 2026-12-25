---
title: "Turn Old 2.5-Inch Drives into One Fast Storage Pool"
description: "Combining an old SSD and two salvaged hard drives into one volume, in a 3D printed enclosure."
pillar: homelab
cover_alt: "Illustration of three small drives stacked in a green enclosure"
---

# Turn Old 2.5-Inch Drives into One Fast Storage Pool

I had an old 2.5-inch SSD gathering dust, along with two 500 GB hard drives salvaged from portable enclosures. My PC still had spare power connectors and six free SATA ports, so I combined all three drives into a single large volume in Windows. It has the speed of an SSD and the space of the hard drives.

## What you need

- **At least one SSD and one hard drive** that you are happy to erase.
- **A free SATA port and SATA power connector** for each drive.
- **Windows 11**, which includes Storage Spaces.
- **A 3D printer**, if you want to make the drive enclosure.

> **Warning:** Creating a pool erases every drive in it. The `Simple` setting used here also keeps no spare copy of your data, so if one drive fails you can lose everything in the pool. Use it for files you have backed up or can replace.

## How it works

This setup is called a tiered storage pool. Windows treats the drives as one volume and decides where to keep each piece of data. Files you use often ("hot" data) stay on the fast SSD, and the rest ("cold" data) moves to the roomier hard drives.

The catch is that the Storage Spaces settings in Windows 11 don't offer tiers. You have to set them up with PowerShell.

## Step 1: Print an enclosure

I started from a [4-bay enclosure on Printables](https://www.printables.com/model/888811-4-25-drive-bay). I only needed room for three drives, so I used Tinkercad to cut it down to three bays.

{% include image.html name="storage-pool-1" figure=true alt="3D model of the custom 3-bay enclosure for 2.5 inch drives, shown in blue" caption="My 3-bay version of the enclosure." %}

I screwed the printed slides onto the drives and fixed the enclosure inside my PC with double-sided foam tape. All three drives fit perfectly.

## Step 2: Wipe the drives

Open **Disk Management** in Windows and delete every partition on the drives you want to use. Check that you have picked the right drives, because this can't be undone.

## Step 3: Create the storage pool

Open PowerShell as an administrator and run the commands below. Change two things first:

- **The storage subsystem name.** Mine includes my PC's name, `BenPC`. Run `Get-StorageSubSystem` to find yours.
- **The tier sizes at the end.** Mine are 231 GB for the SSD and 930 GB for the hard drives. The size check in the next section shows what your drives support.

```powershell
$disks = Get-PhysicalDisk |? {$_.CanPool -eq $true}
New-StoragePool -FriendlyName "HybridPool" -StorageSubsystemFriendlyName "Windows Storage on BenPC" -PhysicalDisks $disks
$ssd_tier = New-StorageTier -StoragePoolFriendlyName "HybridPool" -FriendlyName "SSD_Tier" -MediaType SSD -ResiliencySettingName Simple
$hdd_tier = New-StorageTier -StoragePoolFriendlyName "HybridPool" -FriendlyName "HDD_Tier" -MediaType HDD -ResiliencySettingName Simple
New-VirtualDisk -StoragePoolFriendlyName "HybridPool" -FriendlyName "HybridDisk" -StorageTiers @($ssd_tier,$hdd_tier) -StorageTierSizes @(231GB,930GB)
```

The first line picks up **every** drive that is available for pooling. Run `Get-PhysicalDisk` beforehand to make sure that list holds only the drives you mean to use.

## Step 4: Check your work

These commands helped me while I was learning how Storage Spaces fits together. They only show information and change nothing.

```powershell
# Show the storage subsystem
Get-StorageSubSystem

# Show disks
Get-PhysicalDisk

# Show storage pools
Get-StoragePool

# Show storage tiers
Get-StorageTier

# Show virtual disks
Get-VirtualDisk

# Show disks within the storage pool
$pool=Get-StoragePool -FriendlyName "HybridPool"
Get-PhysicalDisk -StoragePool $pool

# Show the sizes each storage tier supports
Get-StorageTierSupportedSize -FriendlyName "SSD_Tier"
Get-StorageTierSupportedSize -FriendlyName "HDD_Tier"
```

If you want to start again, these commands remove the virtual disk and the pool, **along with everything stored on them**:

```powershell
# Remove the virtual disk
Get-VirtualDisk -FriendlyName "HybridDisk" | Remove-VirtualDisk

# Remove the storage pool
Get-StoragePool -FriendlyName "HybridPool" | Remove-StoragePool
```

## The result

CrystalDiskMark measured about 555 MB/s for reading large files and 252 MB/s for writing them. That won't break any records, but it is impressive for hardware that might otherwise have ended up as e-waste.

{% include image.html name="storage-pool-2" figure=true alt="CrystalDiskMark results for the tiered pool: 554.73 MB/s sequential read and 251.84 MB/s sequential write" caption="Benchmark results for the finished pool." %}
