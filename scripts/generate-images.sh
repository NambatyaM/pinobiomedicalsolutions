#!/bin/bash
# Generate all AI images for PINO Biomedical Solutions website - SEQUENTIAL to avoid rate limits

OUTPUT_DIR="/home/z/my-project/public/images"

generate() {
    local prompt="$1"
    local output="$2"
    local size="$3"
    local max_retries=3
    local attempt=1
    
    while [ $attempt -le $max_retries ]; do
        echo "Generating: $output (attempt $attempt)..."
        if z-ai image -p "$prompt" -o "$output" -s "$size" 2>/dev/null; then
            echo "  ✓ Success: $output"
            return 0
        else
            echo "  ✗ Failed (attempt $attempt), waiting 10s..."
            sleep 10
            attempt=$((attempt + 1))
        fi
    done
    
    echo "  ✗ FAILED after $max_retries attempts: $output"
    return 1
}

echo "=== Generating About section image ==="
generate "A professional African biomedical technician in a navy-blue polo shirt and gloves inspecting a hospital dialysis machine, clean clinical setting, soft natural lighting, realistic photography style, high quality, detailed" "$OUTPUT_DIR/about-technician.png" "864x1152"
sleep 5

echo "=== Generating Gallery image 1 ==="
generate "Close-up of hands using a screwdriver and multimeter to service medical equipment circuitry, teal and white color tones, professional technical photo, high quality, detailed" "$OUTPUT_DIR/gallery-1.png" "1024x1024"
sleep 5

echo "=== Generating Gallery image 2 ==="
generate "African biomedical engineer installing a new patient monitor in a modern hospital ward, bright clean environment, realistic photo style, high quality, detailed" "$OUTPUT_DIR/gallery-2.png" "1024x1024"
sleep 5

echo "=== Generating Gallery image 3 ==="
generate "Technician training hospital nursing staff on how to use a new medical device, professional indoor setting, warm lighting, high quality, detailed" "$OUTPUT_DIR/gallery-3.png" "1024x1024"
sleep 5

echo "=== Generating Gallery image 4 ==="
generate "Wide shot of a well-organized biomedical equipment workshop with tools, spare parts, and diagnostic devices on shelves, teal accent lighting, high quality, detailed" "$OUTPUT_DIR/gallery-4.png" "1024x1024"
sleep 5

echo "=== Generating Gallery image 5 ==="
generate "Technician performing routine maintenance on an air conditioning unit in a hospital server equipment room, realistic industrial-clinical setting, high quality, detailed" "$OUTPUT_DIR/gallery-5.png" "1024x1024"
sleep 5

echo "=== Generating Gallery image 6 ==="
generate "Biomedical technician calibrating an ultrasound machine in a hospital radiology department, professional medical equipment service, realistic photography, high quality, detailed" "$OUTPUT_DIR/gallery-6.png" "1024x1024"

echo ""
echo "=== All image generation attempts complete ==="
ls -la "$OUTPUT_DIR"
