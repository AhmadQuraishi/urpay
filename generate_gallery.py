import os
import json

ICONS_DIR = "/Users/imransababheh/Documents/Ejada/urpay-consumer/ios/DWP/assets/src/assets/icons"
OUTPUT_FILE = "/Users/imransababheh/Documents/Ejada/urpay-consumer/icons_gallery.html"

# Corrected JS Logic in Template
HTML_TEMPLATE = """<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Icon Gallery</title>
    <style>
        :root {
            --bg-color: #f8f9fa;
            --card-bg: #ffffff;
            --text-color: #333333;
            --border-color: #e0e0e0;
        }
        @media (prefers-color-scheme: dark) {
            :root {
                --bg-color: #1a1a1a;
                --card-bg: #2d2d2d;
                --text-color: #e0e0e0;
                --border-color: #404040;
            }
        }
        body { font-family: system-ui, sans-serif; background: var(--bg-color); color: var(--text-color); margin: 0; padding: 20px; }
        .header { position: sticky; top: 0; background: var(--bg-color); padding: 20px 0; z-index: 100; border-bottom: 1px solid var(--border-color); display: flex; justify-content: space-between; align-items: center; }
        .gallery { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 16px; margin-top: 20px; }
        .card { background: var(--card-bg); border: 1px solid var(--border-color); border-radius: 8px; padding: 16px; display: flex; flex-direction: column; align-items: center; text-align: center; cursor: pointer; transition: transform 0.2s; }
        .card:hover { transform: translateY(-2px); box-shadow: 0 4px 6px rgba(0,0,0,0.1); }
        .icon-container { width: 64px; height: 64px; display: flex; align-items: center; justify-content: center; margin-bottom: 12px; }
        .icon-container svg, .icon-container img { max-width: 100%; max-height: 100%; width: auto; height: auto; }
        .filename { font-size: 12px; word-break: break-all; color: var(--text-color); }
        .meta { font-size: 10px; color: #888; margin-top: 4px; }
        
        /* Force Red Fill Logic for Inline SVGs */
        .force-red .card {
            /*background-color: #f0f0f0 !important;*/
        }
        
        /* Only target elements with explicit fill="none" */
        .force-red .icon-container svg[fill="none"],
        .force-red .icon-container svg *[fill="none"] {
            fill: red !important;
            stroke: red !important;
        }



        /* Gray Background Logic */
        .gray-bg .card {
            background-color: #f0f0f0 !important;
            border-color: #ccc;
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>Icon Gallery</h1>
        <div style="display: flex; gap: 10px;">
            <button id="toggleBg" style="padding: 10px; cursor: pointer;">Toggle Gray BG</button>
            <button id="toggleRed" style="padding: 10px; cursor: pointer;">Force Red Fill</button>
            <input type="text" id="search" placeholder="Search icons...">
        </div>
    </div>
    <div id="gallery" class="gallery"></div>
    <script>
        const ICONS = __ICONS_JSON__;
        const gallery = document.getElementById('gallery');
        const searchInput = document.getElementById('search');

        function renderIcons(filterText = '') {
            gallery.innerHTML = '';
            const normalizedFilter = filterText.toLowerCase();
            const keys = Object.keys(ICONS).sort();

            keys.forEach(filename => {
                if (filterText && !filename.toLowerCase().includes(normalizedFilter)) return;

                const card = document.createElement('div');
                card.className = 'card';
                
                const iconContainer = document.createElement('div');
                iconContainer.className = 'icon-container';
                
                const data = ICONS[filename];
                
                if (data.type === 'svg') {
                    iconContainer.innerHTML = data.content;
                } else {
                    const img = document.createElement('img');
                    img.src = data.src;
                    iconContainer.appendChild(img);
                }

                const name = document.createElement('div');
                name.className = 'filename';
                name.textContent = filename;

                card.appendChild(iconContainer);
                card.appendChild(name);
                
                card.onclick = () => {
                   const path = 'ios/DWP/assets/src/assets/icons/' + filename;
                   navigator.clipboard.writeText(path).then(() => alert('Copied: ' + path));
                };
                
                gallery.appendChild(card);
            });
        }

        document.getElementById('toggleRed').addEventListener('click', (e) => {
            document.body.classList.toggle('force-red');
            e.target.textContent = document.body.classList.contains('force-red') ? 'Disable Red Fill' : 'Force Red Fill';
        });

        document.getElementById('toggleBg').addEventListener('click', (e) => {
            document.body.classList.toggle('gray-bg');
            e.target.textContent = document.body.classList.contains('gray-bg') ? 'Disable Gray BG' : 'Toggle Gray BG';
        });

        searchInput.addEventListener('input', (e) => renderIcons(e.target.value));
        
        // Initial Render
        renderIcons();
    </script>
</body>
</html>
"""

def generate_gallery():
    icons_data = {}
    
    try:
        files = sorted(os.listdir(ICONS_DIR))
    except Exception as e:
        print(f"Error reading directory: {e}")
        return

    for f in files:
        if f.startswith('.'): continue
        path = os.path.join(ICONS_DIR, f)
        
        if f.lower().endswith('.svg'):
            try:
                with open(path, 'r', encoding='utf-8') as svg_file:
                    content = svg_file.read()
                    if '<?xml' in content:
                        content = content.split('?>', 1)[1]
                    icons_data[f] = {'type': 'svg', 'content': content}
            except Exception as e:
                print(f"Skipping {f}: {e}")
        else:
            rel_path = "ios/DWP/assets/src/assets/icons/" + f
            icons_data[f] = {'type': 'img', 'src': rel_path}

    json_str = json.dumps(icons_data)
    final_html = HTML_TEMPLATE.replace('__ICONS_JSON__', json_str)
    
    with open(OUTPUT_FILE, 'w', encoding='utf-8') as out:
        out.write(final_html)
    
    print(f"Gallery generated at {OUTPUT_FILE} with {len(icons_data)} icons.")

if __name__ == "__main__":
    generate_gallery()
