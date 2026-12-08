import { mkdirSync, writeFileSync } from "node:fs";

const miloFormulaText = `THE MILO ANIMATION FORMULA: A 30-SECOND SCENE-LOCKED PROMPT SYSTEM

Lock the cat, the rain, and the light before you generate a single frame, and Milo will stay Milo from the first wet pawprint to the lantern's glow.

This is a text-only formula for making a coherent 30-second animated short, "Milo and the Rain Lantern," in six locked scenes of five seconds each. Its rule is simple: never rewrite the character, the visual style, or the sound design from scene to scene. Paste those three locks word for word into every prompt, and change only the scene, the action, the camera, and the final frame. Consistency comes from repetition, not from hoping the model remembers.

1. THE THREE LOCKS

CHARACTER LOCK - paste verbatim in every image and video prompt:
"Milo, a small round orange tabby cat with a cream muzzle and chest, three darker orange stripes on his forehead, one folded left ear tip, large amber eyes, a short tail with a white tip, and a faded teal collar with one tiny brass bell; soft plush proportions, no clothes, no extra markings, no second cat."

STYLE LOCK - paste verbatim in every image and video prompt:
"Hand-painted 2D storybook animation, visible gouache brushstrokes, deep indigo and slate-blue rainy night, warm amber practical light, soft rounded shapes, gentle rain streaks, wet stone reflections, cinematic 16:9 composition, no text, no watermark, no photorealism, no 3D render, no sharp digital outlines."

SOUND LOCK - paste verbatim in every audio or video-with-audio prompt, and keep as the mixing recipe if sound is made separately:
"Soft continuous rain on stone and canvas awnings, distant muffled city hum, one tiny brass collar bell, quiet padded pawsteps, a single warm music-box melody in C major at 72 BPM, no dialogue, no singing, no thunder, no sudden loud sounds."

The locks do three different jobs. The character lock fixes identity: face, markings, collar, and silhouette. The style lock fixes the world: palette, medium, weather, and light. The sound lock fixes the feeling: rain level, bell, tempo, and the absence of dialogue. If a generated shot breaks a lock, reject the shot. Do not fix drift by adding new adjectives, because every new adjective becomes a new design.

2. THE PROMPT TEMPLATE

Use this exact order for every scene:

[STYLE LOCK] + [CHARACTER LOCK] + [PLACE AND WEATHER] + [ONE ACTION BEAT] + [CAMERA MOVE] + [LIGHTING STATE] + [END FRAME] + [SOUND LOCK]

Filled template:
"[STYLE LOCK]. [CHARACTER LOCK]. In [one specific place], Milo [one visible action with a clear beginning and end]. Camera: [one move only - locked, slow push-in, slow pan, or gentle tracking]. Lighting: [the exact light state for this scene]. End on [a still, readable final pose or object] and hold it for the last half second. [SOUND LOCK]."

Four rules make the template work. First, one action beat per scene: walking, shaking off rain, discovering, touching, watching, settling. Two actions in five seconds create morphing paws and melted faces. Second, one camera move per scene; a pan plus a zoom plus a tracking shot is where backgrounds start to swim. Third, always name the end frame, because the end frame of one scene becomes the reference image and the opening composition of the next. Fourth, keep the lighting state explicit and progressive: cold blue, cold blue with a reflection, sheltered blue, blue with an unlit object, first amber spark, full amber glow. The story is told by that light change, so no scene may jump ahead of it.

Negative prompt, where the tool supports one:
"extra cat, duplicate cat, changed markings, missing collar, missing bell, human hands, clothes, text, logo, watermark, photorealistic, 3D, CGI, deformed paws, extra legs, flickering background, daylight, sunshine, lightning."

3. WORKFLOW

Step 1 - Make the reference sheet first. Generate one clean still of Milo from the character and style locks alone: front view, side view, and sitting pose on a plain indigo background. Choose the version with the clearest forehead stripes, folded ear tip, teal collar, and white tail tip. This sheet, not any single scene, is the source of truth for character reference or image-to-video input.

Step 2 - Generate six keyframe stills, one per scene, using the filled template without camera movement. Approve each still against the locks before animating anything: same cat, same collar, same palette, correct lighting state, readable end pose. A wrong still never becomes a right video.

Step 3 - Animate each approved still separately as a five-second image-to-video clip. Feed the still as the first frame, repeat the full filled prompt, and ask for the single action and single camera move only. Generate at least three takes per scene and keep the take with the steadiest markings and the cleanest final half-second hold.

Step 4 - Chain the scenes by their end frames. Export the last frame of each kept clip and compare it with the next scene's keyframe. If the pose or light does not match, regenerate the later scene from the earlier end frame rather than forcing a cut. Cut on the held final pose, never mid-motion.

Step 5 - Build sound as one continuous bed, not six clips. Lay unbroken rain under the whole 30 seconds, add the music-box melody once, then place only three accents: the collar bell when Milo shakes off rain, a soft wooden creak when he reaches the lantern, and a faint warm chime as it lights. Continuous rain hides every picture cut.

Step 6 - Grade once, at the end. Apply one gentle contrast and saturation pass to the assembled film. Never color-correct scenes individually, or the indigo night will drift from shot to shot.

4. TOOLCHAIN AND SETTINGS

Stills: any image model with character-reference or image-reference support. Settings: 16:9, highest available resolution, fixed seed for all six keyframes, reference strength high enough to hold the markings but low enough to allow new poses - start at 0.75 and adjust in steps of 0.05. Save the seed, the reference sheet, and every approved keyframe with its scene number.

Video: any image-to-video model that accepts a first frame and a text prompt. Settings: five seconds per clip, 24 frames per second, 16:9, motion strength low-to-medium (start at 40 percent of the available range), camera control set to the one named move or off if the prompt already states it, and the same seed family across scenes where the tool allows it. Low motion is a feature here: rain, a blink, a tail sway, and a slow push-in read as cinema; large motion reads as morphing.

Audio: a DAW or editor with at least four tracks - rain bed, music box, bell and pawstep accents, and the lantern chime. Rain sits lowest and never stops; the melody stays under the rain's brightest frequencies; accents are short and quiet. Export a stereo mix and check it on a phone speaker, because the bell and chime must survive small speakers without turning harsh.

Edit and finish: assemble in any video editor at 1920 by 1080, 24 frames per second. Use straight cuts on held poses, no transitions except a 12-frame fade in from black at the start and a 24-frame fade out at the end. Upscale only after the edit is locked, and export the master before making any compressed social versions.

5. SCENE-BY-SCENE APPLICATION: MILO AND THE RAIN LANTERN

Scene 1 (0-5s) - The rainy street.
Prompt: style lock + character lock + "on a narrow wet cobblestone street at night, shuttered shopfronts and canvas awnings on both sides, Milo walks toward camera through gentle rain, ears slightly lowered." Camera: slow push-in. Lighting: cold indigo and slate blue only, one distant window glow far behind him. End frame: Milo stops and looks up, rain beading on his forehead stripes. Sound: rain bed and music box enter; one soft bell note as he stops.

Scene 2 (5-10s) - The puddle.
Prompt: style lock + character lock + "beside a wide puddle reflecting the blue street, Milo lowers his head and touches the water with one paw, ripples spreading through his reflection." Camera: locked, low at puddle height. Lighting: cold blue, with the reflection brighter than the street. End frame: Milo lifts his wet paw and stares at the ripples. Sound: rain continues, one tiny splash, melody pauses for a single beat.

Scene 3 (10-15s) - The awning.
Prompt: style lock + character lock + "under a striped canvas awning at the edge of the street, Milo shakes rain from his fur in one quick full-body shake, droplets catching the blue light." Camera: gentle tracking move from his left to his front. Lighting: sheltered blue, rain visible beyond the awning's edge. End frame: Milo sits, fur fluffed, collar bell still swinging. Sound: rain softens under canvas, bell rings clearly once, melody returns.

Scene 4 (15-20s) - The unlit lantern.
Prompt: style lock + character lock + "in a quiet corner by a stone step, Milo discovers a small unlit paper lantern resting on the wet ground and circles it once, nose close to its wooden frame." Camera: slow pan following his circle. Lighting: blue night, lantern pale and unlit, no amber yet. End frame: Milo sits facing the lantern, one paw raised but not touching. Sound: pawsteps on wet stone, a faint wooden creak, melody thins to single notes.

Scene 5 (20-25s) - The light.
Prompt: style lock + character lock + "Milo gently taps the paper lantern once with his raised paw and a warm amber light blooms inside it, lighting his cream muzzle, amber eyes, and the rain around him." Camera: locked close shot, no movement, so the light does the work. Lighting: first amber glow against the indigo night, growing steadily, never flashing. End frame: Milo's paw rests beside the glowing lantern, eyes wide and calm. Sound: one soft chime under the rain, bell silent, melody warms with a low harmony note.

Scene 6 (25-30s) - The lantern lit.
Prompt: style lock + character lock + "wide shot of the rainy street corner, Milo curled beside the glowing paper lantern under the awning's edge, tail wrapped around his paws, rain falling silver through the amber light." Camera: very slow pull-back. Lighting: full warm amber pool around Milo and the lantern, indigo street beyond. End frame: Milo closes his eyes, lantern steady, hold the final half second. Sound: rain, melody resolves to its first note, one last faint bell as he settles, then fade.

6. QUALITY CHECK AND REPAIR RULES

Before assembly, check every clip against five questions. Is it unmistakably the same cat - stripes, folded ear, collar, bell, white tail tip? Is the palette still indigo night with amber only where the story has earned it? Does the clip contain exactly one action and one camera move? Does it end on a held, readable frame that the next scene can start from? Does the sound stay inside the lock - rain, bell, music box, no dialogue, no thunder?

Repair by regenerating the single failing scene from its approved keyframe, changing only the action wording or the seed. Never edit the three locks mid-production, never accept a prettier cat with different markings, and never brighten an early scene to match a later one. The formula's promise is that the audience watches a lantern light up, not a character redesign itself - and that promise is kept entirely by refusing to rewrite the locks.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", miloFormulaText);
console.log(miloFormulaText);
