from flask import Flask, request, send_file, jsonify
from flask_cors import CORS
from moviepy import VideoFileClip, AudioFileClip 
import os

app = Flask(__name__)
CORS(app)

# Supported conversions: source_format -> [list of target formats]
CONVERSIONS = {
    'mp4': ['mp3', 'mkv'],
    'mkv': ['mp4', 'mp3']
}

@app.route('/convert', methods=['POST'])
def convert():
    if 'file' not in request.files:
        return jsonify({"error": "No file provided"}), 400
    
    file = request.files['file']
    target_format = request.form.get('format', '').lower()
    
    if not target_format:
        return jsonify({"error": "No target format specified"}), 400
    
    # Get input file extension
    input_ext = os.path.splitext(file.filename)[1].lstrip('.').lower()
    
    # Validate conversion
    if input_ext not in CONVERSIONS or target_format not in CONVERSIONS.get(input_ext, []):
        return jsonify({"error": f"Conversion from {input_ext} to {target_format} not supported"}), 400
    
    input_path = f"temp_input.{input_ext}"
    output_path = f"temp_output.{target_format}"
    
    file.save(input_path)

    clip = None
    try:
        if target_format == "mp3":
            # Convert to audio file
            if input_ext in ['mp4', 'mkv']:
                clip = VideoFileClip(input_path)
                if clip.audio is None:
                    return jsonify({"error": "Video file has no audio track"}), 400
                clip.audio.write_audiofile(output_path)
            else:
                clip = AudioFileClip(input_path)
                clip.write_audiofile(output_path)
        else:
            # Convert to video file
            clip = VideoFileClip(input_path)
            clip.write_videofile(output_path, codec="libx264")
        
        if clip:
            clip.close()
        
        result = send_file(output_path, as_attachment=True, download_name=f"converted.{target_format}")
        
        # Cleanup after sending
        try:
            if os.path.exists(input_path):
                os.remove(input_path)
            if os.path.exists(output_path):
                os.remove(output_path)
        except:
            pass
        
        return result
    except Exception as e:
        print(f"Error: {e}")
        if clip:
            try:
                clip.close()
            except:
                pass
        return jsonify({"error": str(e)}), 500
    finally:
        # Cleanup input file
        try:
            if os.path.exists(input_path):
                os.remove(input_path)
        except:
            pass

if __name__ == '__main__':
    app.run(port=5000, debug=True)