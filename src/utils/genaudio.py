import edge_tts
import re
import os

SPEAKER_VOICE = "es-ES-AlvaroNeural"

async def main():
    vocab = get_vocab()

    spanish_output = r"C:\Users\Tom\Palabra\mobile\assets\audio\spanish"
    os.makedirs(spanish_output, exist_ok=True)
    for e, s in vocab.items(): 
        output_path = os.path.join(spanish_output, f"{s}.mp3")
        communicate = edge_tts.Communicate(s, SPEAKER_VOICE)
        await communicate.save(output_path)

    english_output = r"C:\Users\Tom\Palabra\mobile\assets\audio\english"
    os.makedirs(english_output, exist_ok=True)
    for e, s in vocab.items(): 
        print(e)
        if e == "Earth / Land":
            output_path = os.path.join(english_output, f"Earth.mp3")
        elif e == "Work / Job":
            output_path = os.path.join(english_output, f"Work.mp3")
        elif e == "Illness / Disease":
            output_path = os.path.join(english_output, f"Illness.mp3")
        else:
            output_path = os.path.join(english_output, f"{e}.mp3")
        communicate = edge_tts.Communicate(e, SPEAKER_VOICE)
        await communicate.save(output_path)
    #print(await edge_tts.list_voices())

def get_vocab():
    vocab_dict = {}
    with open(r"C:\Users\Tom\Palabra\mobile\src\database\vocabulary\data.tsx", "r", encoding="utf-8") as f:
        content = f.read()

        pattern = r"spanish:\s*'([^']+)'.*?english:\s*'([^']+)'"    
        vocab = re.findall(pattern, content)
        for spanish, english in vocab:
            vocab_dict[english] = spanish

    return vocab_dict

import asyncio
asyncio.run(main())