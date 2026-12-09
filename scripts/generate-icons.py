from PIL import Image
import os

proj = os.path.join(os.path.dirname(__file__), '..')
src = os.path.join(proj, 'assets', 'branding', 'app-icon.png')
img = Image.open(src).convert('RGBA')

sizes = {
    'mipmap-mdpi': 48,
    'mipmap-hdpi': 72,
    'mipmap-xhdpi': 96,
    'mipmap-xxhdpi': 144,
    'mipmap-xxxhdpi': 192,
}
for folder, size in sizes.items():
    d = os.path.join(proj, 'android', 'app', 'src', 'main', 'res', folder)
    os.makedirs(d, exist_ok=True)
    resized = img.resize((size, size), Image.Resampling.LANCZOS)
    resized.save(os.path.join(d, 'ic_launcher.png'))
    resized.save(os.path.join(d, 'ic_launcher_round.png'))

fg_sizes = {
    'drawable-mdpi': 108,
    'drawable-hdpi': 162,
    'drawable-xhdpi': 216,
    'drawable-xxhdpi': 324,
    'drawable-xxxhdpi': 432,
}
for folder, size in fg_sizes.items():
    d = os.path.join(proj, 'android', 'app', 'src', 'main', 'res', folder)
    os.makedirs(d, exist_ok=True)
    resized = img.resize((size, size), Image.Resampling.LANCZOS)
    resized.save(os.path.join(d, 'ic_launcher_foreground.png'))

ios_dir = os.path.join(proj, 'ios', 'DotsAndBoxes', 'Images.xcassets', 'AppIcon-1024.imageset')
os.makedirs(ios_dir, exist_ok=True)
img.resize((1024, 1024), Image.Resampling.LANCZOS).save(os.path.join(ios_dir, 'AppIcon-1024.png'))

appicon_dir = os.path.join(proj, 'ios', 'DotsAndBoxes', 'Images.xcassets', 'AppIcon.appiconset')
if os.path.isdir(appicon_dir):
    img.resize((1024, 1024), Image.Resampling.LANCZOS).save(
        os.path.join(appicon_dir, 'AppIcon-1024.png')
    )

print('Icons generated')
