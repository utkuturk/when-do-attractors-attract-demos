PennController.ResetPrefix(null); // Initiates PennController
PennController.DebugOff(); // turn off debugger

// PUBLIC DEMO ====================================================================
// No consent form, demographics or participant IDs, and nothing leaves the browser:
// the demo stops on its last page ("end"), before PennController would upload the
// recordings or send the results. To collect data, set UPLOAD_URL to your own
// recording server and end the Sequence with SendResults().
const UPLOAD_URL = "https://example.com/recordings"; // placeholder, never contacted

// VARIABLES & FUNCTIONS=======================

// Images and audio are in chunk_includes.

var headerFontSize = "36";
var bodyFontSize = "22";
var crossFontSize = "70";
var proceedFontSize = "70";
var crossTime = 500;
var distractorTotalTime = 2000;
var distractorOnlyTime = 150;
var pictureTotalTime = 5000; // check these times
var pictureOnlyTime =
  pictureTotalTime - (distractorTotalTime - distractorOnlyTime); //2,850

//let showProgressBar = false;

var distractor = {
  "font-size": "50",
  color: "white",
  "-webkit-text-fill-color": "red", // to make the text visible on a picture via white shadow
  "-webkit-text-stroke": "1px", // to make the text visible on a picture via white shadow
};
var header = { "font-size": headerFontSize, "text-align": "center" };
var trialImage = { width: "90%" };

const subject_id = "DEMO";

//for inserting breaks
function SepWithN(sep, main, n) {
  this.args = [sep, main];

  this.run = function (arrays) {
    assert(
      arrays.length == 2,
      "Wrong number of arguments (or bad argument) to SepWithN"
    );
    assert(parseInt(n) > 0, "N must be a positive number");
    let sep = arrays[0];
    let main = arrays[1];

    if (main.length <= 1) return main;
    else {
      let newArray = [];
      while (main.length) {
        for (let i = 0; i < n && main.length > 0; i++)
          newArray.push(main.pop());
        for (let j = 0; j < sep.length && main.length > 0; ++j)
          newArray.push(sep[j]);
      }
      return newArray;
    }
  };
}
function sepWithN(sep, main, n) {
  return new SepWithN(sep, main, n);
}

////////////////////////////

Sequence(
  "demo-intro",
  "initiate_recorder",
  "recording_test",
  startsWith("inst-"),
  "preloadTrial",
  startsWith("intro_"),
  sepWithN("break", randomize("habituation"), 15),
  startsWith("prac-"),
  "exp-start",
  sepWithN(
      "break",
      rshuffle(
        "trial_ballerina",
        "trial_boy",
        "trial_chef",
        "trial_clown",
        "trial_cowboy",
        "trial_dog",
        "trial_monkey",
        "trial_octopus",
        "trial_penguin",
        "trial_pirate",
        "trial_rabbit",
        "trial_snail",
        "control_baby",
        "control_girl",
        "control_man",
        "control_woman"
      ),
      18
  ),
  "end"
);

CheckPreloaded().label("preloadTrial"); // Change this to preload all

Header(
  newVar("head").global(), //Header(newVar("Preamble").global());
  newVar("verb_type").global(), //Header(newVar("Condition").global());
  newVar("distractor").global(), //Header(newVar("FillerType").global());
  newVar("distractor_type").global(), //Header(newVar("ItemNumber").global());
  newVar("np_number").global(),
  newVar("itemnum").global()
)
  .log("head", getVar("head"))
  .log("verb_type", getVar("verb_type"))
  .log("distractor", getVar("type"))
  .log("itemnum", getVar("itemnum"))
  .log("distractor_type", getVar("distractor_type"))
  .log("np_number", getVar("np_number"));

// // RECORDER=======================

InitiateRecorder(UPLOAD_URL).label("initiate_recorder");

newTrial(
  "recording_test",
  newText(
    "This experiment involves audio recording. " +
      "Before you start the experiment, please test your recording."
  )
    .bold()
    .print(),
  newText(".   ") // Adding space for formatting
    .print()
    .color("white"),
  newText(
    "Please record yourself saying the sentence 'This is a test' (this recording will be saved). " +
      "To start the recording, press the Record button below. " +
      "To stop the recording, press it again. " +
      "To test whether your voice was recorded, click the play button."
  ).print(),
  newText(".   ") // Adding space for formatting
    .print()
    .color("white"),
  newVoiceRecorder("test-recorder").print(),
  newText(".   ") // Adding space for formatting
    .print()
    .color("white"),
  newText(
    "Make sure you can hear your voice clearly in the playback before you continue. " +
      "<b>Please do not hesitate to test recording yourself multiple times to adjust your volume, " +
      "and make sure you can hear your voice clearly in the playback before you continue.</b>"
  ).print(),
  newText(".   ") // Adding space for formatting
    .print()
    .color("white"),
  newText(".   ") // Adding space for formatting
    .print()
    .color("white"),
  newText(
    "During the experiment, recordings will start and stop automatically. " +
      "There is a notification at the top of the page that will indicate when audio is being recorded."
  ).print(),
  newText(".   ") // Adding space for formatting
    .print()
    .color("white"),
  newText(".   ") // Adding space for formatting
    .print()
    .color("white"),
  newText(
    "Note: The experiment introduction will involve audio, " +
      "so please leave your computer audio on during the experiment " +
      "(listening through headphones is okay)."
  )
    .italic()
    .print(),
  newText(".   ") // Adding space for formatting
    .print()
    .color("white"),
  newText(".   ") // Adding space for formatting
    .print()
    .color("white"),
  newButton("continue", "Click here to continue")
    .print()
    .wait(
      getVoiceRecorder("test-recorder")
        .test.recorded()
        .failure(
          newText("Please test your audio recording before continuing")
            .color("red")
            .print()
        )
    )
);



// ////////////////////////////

newTrial(
  "inst-1",
  newText(
    "<center><b>Instructions</b></center>" +
      "<p>Please read these instruction sections carefully! " +
      "If you fail to understand the task, your data will NOT be usable." +
      "<p>In this experiment, you will be describing short scenes. Your descriptions will be recorded." +
      "<p>This experiment requires your FULL ATTENTION. " +
      "The experiment is reasonably brief. Most people find that the study takes around 40 minutes. " +
      "During this time, you must give your complete attention." +
      "<p>Before proceeding please make sure:<ol>" +
      "<li>You are using your <b>computer</b>, and not your phone or tablet,</li>" +
      "<li>You are using <b>Google Chrome</b>, and not Safari or Firefox,</li>" +
      "<li>You have a <b>working mouse/trackpad and keyboard</b>,</li>" +
      "<li>You are a native speaker of <b>American English</b>,</li>" +
      "<li>You are <b>older than 18</b> years old,</li>" +
      "<li>This is your <b>first time doing this experiment</b>,</li>" +
      "<li>You were able to record yourself and listen to your recording.</li></ol>"
  )
    .css({ "font-size": bodyFontSize, "line-height": "125%" })
    .print(),
  newButton("Next").center().settings.css("margin", "40px").print().wait()
);

newTrial(
  "inst-2",
  newText(
    "<center><b>Instructions</b></center>" +
      "<p>During the introduction of the experiment, " +
      "you will hear audio recordings explaining the experiment. " +
      "You will progress through the introduction by pressing keys on your keyboard." +
      "<p>You will be able to progress to the next part of the introduction " +
      "only once the recording for that slide has finished playing." +
      "<p>You will also be asked to practice " +
      "recording some descriptions of the scenes during the introduction."
  )
    .css({ "font-size": bodyFontSize, "line-height": "125%" })
    .print(),
  newButton("Next").center().settings.css("margin", "40px").print().wait()
);

newTrial(
  "inst-3",
  newText(
    "<center><b>Instructions</b></center>" +
      "<p>After the introduction section, " +
      "you will go through a familiarization section in which " +
      "all actions and objects that you will see in the experiment will be presented to you." +
      "<p>You will see a scene and a description of the scene. " +
      "You will also hear the description read out loud. " +
      "Once the recording for that scene has finished playing, " +
      "you will be asked to describe the scene by talking out loud." +
      "<p>It is crucial that you familiarize yourself with the words we use for these actions and objects, " +
      "as you will be asked to describe them later in the experiment using the same words without any aid." +
      "<p>After the familiarization section, " +
      "you will have another practice session to familiarize yourself with the experimental task."
  )
    .css({ "font-size": bodyFontSize, "line-height": "125%" })
    .print(),
  newButton("Next").center().settings.css("margin", "40px").print().wait()
);

newTrial(
  "inst-4",
  newText(
    "<center><b>Instructions</b></center>" +
      "<p>Please move to a quiet environment so that there are no background sounds " +
      "(e.g. music, television, voices) that will be picked up in the audio recordings. " +
      "Please also silence computer notifications or use headphones " +
      "(note that there will be audio during the experiment, so please do not mute your computer)." +
      "<p>When you are ready, please turn off any distractions " +
      "such as music, television, or your cell phone for the duration of the experiment, " +
      "and click below to begin the introduction section. Thank you!"
  )
    .css({ "font-size": bodyFontSize, "line-height": "125%" })
    .print(),
  newButton("Proceed to Introduction Section")
    .center()
    .settings.css("margin", "40px")
    .print()
    .wait()
);

// INTRODUCTION ==================================

newTrial(
  "intro_slide1",
  newText("intro1-title", "Introduction<br><br>")
    .css(header)
    .center()
    .bold()
    .print(),
  newText(
    "intro1-body",
    "In this experiment, you will see pictures of animals or people performing an action. " +
      "For each scene, you are expected to describe the scene by saying who is doing what." +
      "<p>Let's practice some examples together." +
      "<p>Proceed by pressing any key on your keyboard"
  )
    .css({ "font-size": bodyFontSize }) // audio1
    .center()
    .print(),
  newTimer(300).start().wait(),
  newAudio("IntroAudio1", "IntroAudio1.m4a").play(), // audio recording of the text above
  newTimer(1000).start().wait(),
  newKey("anykey1", "").wait(),
  getAudio("IntroAudio1").wait("first")
);

newTrial(
  "intro_slide2",
  newImage("intro-2.jpg").center().print(),
  newTimer(300).start().wait(),
  newAudio("IntroAudio2a", "IntroAudio2a.m4a").play(),
  //Take a look at this scene. Can you describe what the boy is doing?
  //When you are ready, press any button to see the answer.
  newTimer(1000).start().wait(),
  newKey("anykey2", "").wait(),
  getAudio("IntroAudio2a").wait("first"),
  newText(
    "intro2-body",
    "The boy is yawning.<br><br><br>Press any key to proceed"
  )
    .css({ "font-size": bodyFontSize, "text-align": "center" })
    .center()
    .print(),
  newTimer(300).start().wait(),
  newAudio("IntroAudio2b", "IntroAudio2b.m4a").play(),
  //If you described the scene as 'The boyn is yawning', you are correct, good job!
  //When you are ready, press any button to continue
  newTimer(1000).start().wait(),
  newKey("anykey3", "").wait(),
  getAudio("IntroAudio2b").wait("first")
  // maybe make it so that "press any..." part comes after they hear the audio?
);

newTrial(
  "intro_slide3",
  newImage("intro-3.jpg").center().print(),
  newTimer(300).start().wait(),
  newAudio("IntroAudio3a", "IntroAudio3a.m4a").play(),
  //Take a look at this scene. Can you describe what the penguins are doing?
  //When you are ready, press any button to see the answer.
  newTimer(1000).start().wait(),
  newKey("anykey4", "").wait(),
  getAudio("IntroAudio3a").wait("first"),
  newText(
    "intro3-body",
    "The penguins are sneezing.<br><br><br>Press any key to proceed"
  )
    .css({ "font-size": bodyFontSize, "text-align": "center" })
    .center()
    .print(),
  newTimer(300).start().wait(),
  newAudio("IntroAudio3b", "IntroAudio3b.m4a").play(),
  //If you described the scene as 'The penguins are sneezing', you are correct, good job!
  //When you are ready, press any button to continue
  newTimer(1000).start().wait(),
  newKey("anykey5", "").wait(),
  getAudio("IntroAudio3b").wait("first")
);

newTrial(
  "intro_slide4",
  newText("intro4-title", " <br><br>").css(header).center().bold().print(),
  newText(
    "intro4-body",
    "Now it gets a little bit more complicated. " +
      "In addition to people and animals, there are going to be some objects on the screen." +
      "<p>These objects will be important later in the experiment. " +
      "<b>For now, continue describing the action that the person or animal is doing.</b>" +
      "<p>Press any key to proceed"
  )
    .css({ "font-size": bodyFontSize, "text-align": "center" })
    .center()
    .print(),
  newTimer(300).start().wait(),
  newAudio("IntroAudio4", "IntroAudio4.m4a").play(), //The text above
  newTimer(1000).start().wait(),
  newKey("anykey6", "").wait(),
  getAudio("IntroAudio4").wait("first")
);

newTrial(
  "intro_slide5",
  newImage("intro-5.jpg")
    .css({ width: "75%" })
    .center()
    .print("center at 50vw"),
  newTimer(300).start().wait(),
  newAudio("IntroAudio5a", "IntroAudio5a.m4a").play(),
  //Take a look at this scene. Try to describe what the women are doing?
  //When you are ready, press any key to see the answer.
  newTimer(1000).start().wait(),
  newKey("anykey7", "").wait(),
  getAudio("IntroAudio5a").wait("first"),
  newText(
    "intro5-body",
    "The women are surfing.<br><br><br>Press any key to proceed"
  )
    .css({ "font-size": bodyFontSize, "text-align": "center" })
    .center()
    .print(),
  newTimer(300).start().wait(),
  newAudio("IntroAudio5b", "IntroAudio5b.m4a").play(),
  //If you described the scene as 'The women are surfing', you are correct, good job!
  //When you are ready, press any button to continue
  newTimer(1000).start().wait(),
  newKey("anykey8", "").wait(),
  getAudio("IntroAudio5b").wait("first")
);

newTrial(
  "intro_slide6",
  newText("intro6-title", " <br><br>").css(header).center().bold().print(),
  newText(
    "intro6-body",
    "Now you will see more than one scene on the screen. " +
      "<p>The scene you need to describe will be marked with a red arrow. " +
      "You will be expected to describe the scene as well as to add extra information " +
      "that clarifies which person or animal you are talking about. " +
      "The scene that's marked with an arrow will be located above or below an object. " +
      "To correctly identify who is doing the action, mention which object they are above or below. " +
      "<p>Let's see an example of this." +
      "<p>Press any key to proceed."
  )
    .css({ "font-size": bodyFontSize, "text-align": "center" })
    .center()
    .print(),
  newTimer(300).start().wait(),
  newAudio("IntroAudio6", "IntroAudio6.m4a").play(), //The text above
  newTimer(1000).start().wait(),
  newKey("anykey9", "").wait(),
  getAudio("IntroAudio6").wait("first")
);

newTrial(
  "intro_slide7",
  newImage("intro-7.jpg")
    .css({ width: "80%" })
    .center()
    .print("center at 50vw"),
  newText(
    "intro7-body",
    "When describing the scene above, the sentence " +
      "'The women are surfing,' is not an appropriate given it is not clear which women you are describing. " +
      "<p>A better description is:<br><b>The women above the broom are surfing.</b>" +
      "<p>Press any key to proceed."
  )
    .css({ "font-size": bodyFontSize, "text-align": "center" })
    .center()
    .print(),
  newTimer(300).start().wait(),
  newAudio("IntroAudio7", "IntroAudio7.m4a").play(), //audio7
  // The text above
  newTimer(1000).start().wait(),
  newKey("anykey10", "").wait(),
  getAudio("IntroAudio7").wait("first")
);

newTrial(
  "intro_slide8",
  newText("intro8-title", " <br><br>").css(header).center().bold().print(),
  newText(
    "intro8-body",
    "Before moving on to the familiarization section of the experiment, " +
      "let's practice the examples you saw in the Introduction." +
      "<p>You will see the two examples you saw during this section, " +
      "and the correct descriptions of these scenes, along with the audio description. " +
      "<p>After the audio for that scene finishes playing, we will automatically begin recording you. " +
      "You are expected to describe the scene the same way the person in the audio did. " +
      "Once you describe the scene, press any key to stop the recording and move on to the next trial." +
      "<p>Press any key to proceed to the practice."
  )
    .css({ "font-size": bodyFontSize, "text-align": "center" })
    .center()
    .print(),
  newTimer(300).start().wait(),
  newAudio("IntroAudio8", "IntroAudio8.m4a").play(), //The text above
  newTimer(1000).start().wait(),
  newKey("anykey11", "").wait(),
  getAudio("IntroAudio8").wait("first")
);

newTrial(
  "intro_ready-1",
  newText("intro-ready-1-title", "READY?")
    .css({ "font-size": headerFontSize, "text-align": "center" })
    .center()
    .bold()
    .print(),
  newText("intro-ready-1-body", "<br><br>PRESS ANY KEY TO PROCEED")
    .css({ "font-size": bodyFontSize, "text-align": "center" })
    .center()
    .print(),
  newKey("anykey12", "").wait()
);

newTrial(
  "intro_prac-1",
  // Picture
  newImage("intro-prac-1", "intro-prac-1.jpg")
    .size(920, 690)
    .print("center at 50vw", "middle at 40vh"),
  newText("intro-prac-1-text", "<br>The boy below the tomato is yawning.")
    .css({ "font-size": bodyFontSize, "text-align": "center" })
    .color("red")
    .bold()
    .print("center at 50vw", "middle at 80vh"),
  newAudio("intro-prac-1-audio", "IntroPrac1.m4a").play(),
  // Key
  newTimer(1000).start().wait(),
  // newKey("anykey", "").wait(),
  getAudio("intro-prac-1-audio").wait("first"),
  newVoiceRecorder("intro-prac-1-audio_" + subject_id).record(),
  newKey("anykey13", "").wait(),
  getVoiceRecorder("intro-prac-1-audio_" + subject_id).stop(),
  getText("intro-prac-1-text").remove(),
  newText("intro-prac-1-proceed", "<br>Press any key to proceed")
    .css({ "font-size": bodyFontSize, "text-align": "center" })
    .print("center at 50vw", "middle at 80vh"),
  newKey("anykey", "").wait()
).setOption("hideProgressBar", true);

newTrial(
  "intro_ready-2",
  newText("intro-ready-2-title", "READY?")
    .css({ "font-size": headerFontSize, "text-align": "center" })
    .center()
    .bold()
    .print(),
  newText("intro-ready-2-body", "<br><br>PRESS ANY KEY TO PROCEED")
    .css({ "font-size": bodyFontSize, "text-align": "center" })
    .center()
    .print(),
  newKey("anykey14", "").wait()
);

newTrial(
  "intro_prac-2",
  // Picture
  newImage("intro-prac-2", "intro-prac-2.jpg")
    .size(920, 690)
    .print("center at 50vw", "middle at 40vh"),
  newText("intro-prac-2-text", "<br>The women above the broom are surfing.")
    .css({ "font-size": bodyFontSize, "text-align": "center" })
    .color("red")
    .bold()
    .print("center at 50vw", "middle at 80vh"),
  newAudio("intro-prac-2-audio", "IntroPrac2.m4a").play(),
  // Key
  newTimer(1000).start().wait(),
  // newKey("anykey", "").wait(),
  getAudio("intro-prac-2-audio").wait("first"),
  newVoiceRecorder("intro-prac-2-audio_" + subject_id).record(),
  newKey("anykey", "").wait(),
  getVoiceRecorder("intro-prac-2-audio_" + subject_id).stop(),
  getText("intro-prac-2-text").remove(),
  newText("intro-prac-1-proceed", "<br>Press any key to proceed")
    .css({ "font-size": bodyFontSize, "text-align": "center" })
    .print("center at 50vw", "middle at 80vh"),
  newKey("anykey15", "").wait()
).setOption("hideProgressBar", true);

newTrial(
  "intro_slide9",
  newText("intro9-title", " <br><br>").css(header).center().bold().print(),
  newText(
    "intro9-body",
    "Thank you for practicing these sentences with us! Don’t worry if you made a mistake. " +
      "You will have plenty of practice sessions before the experiment starts!" +
      "<p>In the following section, " +
      "you will see all the actions and objects that you will encounter in the experiment. " +
      "You will be provided an audio recording of the description of the scene, " +
      "as well as its text version. " +
      "Look at every scene, read and listen to the correct descriptions carefully. " +
      "<p><b>You are expected to become familiar with the specific words " +
      "and descriptions shown during these practice sessions. Later in the experiment, " +
      "you will be expected to describe the scenes using these words. Take as much time as you need.</b>" +
      "<p> After you have looked at the scene and have read and listened to the description, " +
      "press any key to record yourself reading the description out loud. " +
      "Your voice will be recorded as you speak. After you finish recording yourself, " +
      "press any key to stop the recording and move on to the next trial." +
      "<p>Press any key to proceed to the familiarization section"
  )
    .css({ "font-size": bodyFontSize, "text-align": "center" })
    .center()
    .print(),
  newTimer(300).start().wait(),
  newAudio("IntroAudio9", "IntroAudio9.m4a").play(),
  // The text above
  newTimer(1000).start().wait(),
  newKey("anykey16", "").wait(),
  getAudio("IntroAudio9").wait("first")
);

newTrial(
  "intro_ready-last",
  newText("intro-ready-last-title", "READY?")
    .css({ "font-size": headerFontSize, "text-align": "center" })
    .center()
    .bold()
    .print(),
  newText(
    "intro-ready-last-body",
    "<br><br>PRESS ANY KEY TO PROCEED TO FAMILIARIZATION"
  )
    .css({ "font-size": bodyFontSize, "text-align": "center" })
    .center()
    .print(),
  newKey("anykey17", "").wait()
);

// HABITUATION =======================

Template(GetTable("habituation.csv"), (row) =>
  newTrial(
    "habituation",
    // Present Cross
    newText("cross", "+")
      .css({ "font-size": crossFontSize })
      .print("center at 50vw", "middle at 40vh"),
    // Cross Timer
    newTimer("cross", crossTime).start().wait(),
    // Remove Cross
    getText("cross").remove(),

    // Picture
    newImage("habit_trials", row.filename)
      .css({ width: "80%" })
      .print("center at 50vw", "middle at 45vh"),
    // Recording
    newAudio("hab-audio", "Hab" + row.id + ".m4a").play(),
    newText("habit-text-first", "<br>" + row.sentence)
      .css({ "font-size": "18", "text-align": "center" })
      .print("center at 50vw", "middle at 75vh"),
    getAudio("hab-audio").wait("first"),
    getText("habit-text-first").remove(),
    newText("habit-text-inst", "<br>" + "Press any key to start recording")
      .css({ "font-size": "18", "text-align": "center" })
      .print("center at 50vw", "middle at 75vh"),
    // Key
    // newTimer(1000).start().wait(),
    newKey("habit-anykey", "").wait(),
    getText("habit-text-inst").remove(),
    // Text
    newText("habit-text", "<br>" + row.sentence)
      .css({ "font-size": bodyFontSize, "text-align": "center" })
      .color("red")
      .bold()
      .print("center at 50vw", "middle at 75vh"),
    newVoiceRecorder(row.filename.replace(".jpg", "_") + subject_id).record(),
    newKey("anykey18", "").wait(),
    getVoiceRecorder(row.filename.replace(".jpg", "_") + subject_id).stop(),
    getText("habit-text").remove(),
    getImage("habit_trials").remove(),
    newText("Press any key to proceed")
      .css({ "font-size": proceedFontSize })
      .print("center at 50vw", "middle at 40vh"),
    newKey("anykey19", "").wait()
  ).setOption("hideProgressBar", true)
);

// PRACTICE =======================

newTrial(
  "prac-1-intro",
  newText("prac-1-title", "Now, it is your turn!")
    .css({ "font-size": headerFontSize, "text-align": "center" })
    .center()
    .bold()
    .print(),
  newText(
    "prac-1-body",
    "<p>This time, you will see two scenes at the same time, but you will describe only one of them. " +
      "The scene you need to describe will be marked with a red arrow." +
      "<p>Describe the scene that is marked with a red arrow by talking out loud." +
      "<p>Don't forget to use words like <b>above</b> or <b>below</b> " +
      "to make it clear which scene you are describing. " +
      "<b>Only mention the item directly above or below the scene marked with a red arrow.</b>" +
      "<p>This time, you won't receive any assistance before describing the scene, " +
      "and your voice recording will commence simultaneously with the appearance of the image. " +
      "After giving your descriptions, you can press any key to see the answer, " +
      "and then press again to move on to the next scene." +
      "<p>Press any key to start the Practice Session"
  )
    .css({ "font-size": bodyFontSize, "text-align": "center" })
    .center()
    .print(),
  newTimer(300).start().wait(),
  newAudio("PracAudio1", "PracAudio1.m4a").play(), // The text above
  newTimer(1000).start().wait(),
  newKey("anykey20", "").wait(),
  getAudio("PracAudio1").wait("first")
);

newTrial(
  "prac-1-1-ready",
  newText("prac-1-1-ready-title", "READY?")
    .css({ "font-size": headerFontSize, "text-align": "center" })
    .center()
    .bold()
    .print(),
  newText("prac-1-1-ready-body", "<br><br>PRESS ANY KEY TO PROCEED")
    .css({ "font-size": bodyFontSize, "text-align": "center" })
    .center()
    .print(),
  newKey("anykey21", "").wait()
);

newTrial(
  "prac-1-1",
  newVoiceRecorder("prac-1-1_" + subject_id).record(),
  newImage("prac-1-1", "prac-1-1.jpg")
    .css(trialImage)
    .center()
    .print("center at 55vw", "middle at 40vh"),
  newTimer(2000).start().wait(),
  newText(
    "prac-1-1-remember",
    "Remember to press to see the answer after giving your description"
  )
    .css({ "font-size": bodyFontSize, "text-align": "center" })
    .center()
    .print("center at 50vw", "middle at 75vh"),
  newKey("anykey22", "").wait(),
  getVoiceRecorder("prac-1-1_" + subject_id).stop(),
  getText("prac-1-1-remember").remove(),
  newText(
    "prac-1-1-answer",
    "The pirate below the apples is coughing.<br><br>Press to proceed"
  )
    .css({ "font-size": bodyFontSize, "text-align": "center" })
    .center()
    .print("center at 50vw", "middle at 75vh"),
  newKey("anykey23", "").wait()
).setOption("hideProgressBar", true);

newTrial(
  "prac-1-2-ready",
  newText("prac-1-2-ready-title", "READY?")
    .css({ "font-size": headerFontSize, "text-align": "center" })
    .center()
    .bold()
    .print(),
  newText("prac-1-2-ready-body", "<br><br>PRESS ANY KEY TO PROCEED")
    .css({ "font-size": bodyFontSize, "text-align": "center" })
    .center()
    .print(),
  newKey("anykey24", "").wait()
);

newTrial(
  "prac-1-2",
  newVoiceRecorder("prac-1-2_" + subject_id).record(),
  newImage("prac-1-2", "prac-1-2.jpg")
    .css(trialImage)
    .center()
    .print("center at 55vw", "middle at 40vh"),
  newTimer(2000).start().wait(),
  newText(
    "prac-1-2-remember",
    "Remember to press to see the answer after giving your description"
  )
    .css({ "font-size": bodyFontSize, "text-align": "center" })
    .center()
    .print("center at 50vw", "middle at 75vh"),
  newKey("anykey25", "").wait(),
  getVoiceRecorder("prac-1-2_" + subject_id).stop(),
  getText("prac-1-2-remember").remove(),
  newText(
    "prac-1-2-answer",
    "The rabbits above the hammers are shaking.<br><br>Press to proceed"
  )
    .css({ "font-size": bodyFontSize, "text-align": "center" })
    .center()
    .print("center at 50vw", "middle at 75vh"),
  newKey("anykey26", "").wait()
).setOption("hideProgressBar", true);

newTrial(
  "prac-1-3-ready",
  newText("prac-1-3-ready-title", "READY?")
    .css({ "font-size": headerFontSize, "text-align": "center" })
    .center()
    .bold()
    .print(),
  newText("prac-1-3-ready-body", "<br><br>PRESS ANY KEY TO PROCEED")
    .css({ "font-size": bodyFontSize, "text-align": "center" })
    .center()
    .print(),
  newKey("anykey27", "").wait()
);

newTrial(
  "prac-1-3",
  newVoiceRecorder("prac-1-3_" + subject_id).record(),
  newImage("prac-1-3", "prac-1-3.jpg")
    .css(trialImage)
    .center()
    .print("center at 55vw", "middle at 40vh"),
  newTimer(2000).start().wait(),
  newText(
    "prac-1-3-remember",
    "Remember to press any key to see the answer after giving your description"
  )
    .css({ "font-size": bodyFontSize, "text-align": "center" })
    .center()
    .print("center at 50vw", "middle at 75vh"),
  newKey("anykey28", "").wait(),
  getVoiceRecorder("prac-1-3_" + subject_id).stop(),
  getText("prac-1-3-remember").remove(),
  newText(
    "prac-1-3-answer",
    "The babies below the lemon are crawling.<br><br>Press to proceed"
  )
    .css({ "font-size": bodyFontSize, "text-align": "center" })
    .center()
    .print("center at 50vw", "middle at 75vh"),
  newKey("anykey29", "").wait()
).setOption("hideProgressBar", true);

newTrial(
  "prac-1-fin",
  newText("prac-1-fin-title", "Practice 1 Complete!")
    .css({ "font-size": headerFontSize, "text-align": "center" })
    .center()
    .bold()
    .print(),
  newText("prac-1-fin-body", "<br><br>PRESS ANY KEY TO PROCEED")
    .css({ "font-size": bodyFontSize, "text-align": "center" })
    .center()
    .print(),
  newKey("anykey33", "").wait()
);

// PRAC3
newTrial(
  "prac-2-intro",
  newText(
    "prac-2-body",
    "We will make things slightly more complicated." +
      "<p>In addition to the scenes, you will see some words on the screen in red. " +
      "They will be presented on top of the scenes. " +
      "You should still focus only on the scenes and describe the one " +
      "that is marked with a red arrow by talking out loud, exactly like you just did." +
      "<p>Don't forget to use words like <b>above</b> or <b>below</b> " +
      "to make it clear which scene you are describing. " +
      "<b>Only mention the item directly above or below the scene marked with a red arrow.</b> " +
      "After giving your descriptions, you can press any key to see the answer, " +
      "and then press again to move on to the next scene." +
      "<p> Press any key to start the Practice Session"
  )
    .css({ "font-size": bodyFontSize, "text-align": "center" })
    .center()
    .print(),
  newTimer(300).start().wait(),
  newAudio("PracAudio2", "PracAudio2.m4a").play(), // The text above
  newTimer(1000).start().wait(),
  newKey("anykey34", "").wait(),
  getAudio("PracAudio2").wait("first")
);

newTrial(
  "prac-2-1-ready",
  newText("prac-2-1-ready-title", "READY?")
    .css({ "font-size": headerFontSize, "text-align": "center" })
    .center()
    .bold()
    .print(),
  newText("prac-2-1-ready-body", "<br><br>PRESS ANY KEY TO PROCEED")
    .css({ "font-size": bodyFontSize, "text-align": "center" })
    .center()
    .print(),
  newKey("anykey35", "").wait()
);

newTrial(
  "prac-2-1",
  newVoiceRecorder("prac-2-1_" + subject_id).record(),
  newImage("prac-2-1", "prac-2-1.jpg")
    .css(trialImage)
    .center()
    .print("center at 55vw", "middle at 40vh"),
  newTimer(2000).start().wait(),
  newText(
    "prac-2-1-remember",
    "Remember to press to see the answer after giving your description"
  )
    .css({ "font-size": bodyFontSize, "text-align": "center" })
    .center()
    .print("center at 50vw", "middle at 70vh"),
  newKey("anykey36", "").wait(),
  getVoiceRecorder("prac-2-1_" + subject_id).stop(),
  getText("prac-2-1-remember").remove(),
  newText(
    "prac-2-1-answer",
    "The cowboy above the dressers is falling.<br><br>Press to proceed"
  )
    .css({ "font-size": bodyFontSize, "text-align": "center" })
    .center()
    .print("center at 50vw", "middle at 70vh"),
  newKey("anykey37", "").wait()
).setOption("hideProgressBar", true);

newTrial(
  "prac-2-2-ready",
  newText("prac-2-2-ready-title", "READY?")
    .css({ "font-size": headerFontSize, "text-align": "center" })
    .center()
    .bold()
    .print(),
  newText("prac-2-2-ready-body", "<br><br>PRESS ANY KEY TO PROCEED")
    .css({ "font-size": bodyFontSize, "text-align": "center" })
    .center()
    .print(),
  newKey("anykey38", "").wait()
);

newTrial(
  "prac-2-2",
  newVoiceRecorder("prac-2-2_" + subject_id).record(),
  newImage("prac-2-2", "prac-2-2.jpg")
    .css(trialImage)
    .center()
    .print("center at 55vw", "middle at 40vh"),
  newTimer(2000).start().wait(),
  newText(
    "prac-2-2-remember",
    "Remember to press to see the answer after giving your description"
  )
    .css({ "font-size": bodyFontSize, "text-align": "center" })
    .center()
    .print("center at 50vw", "middle at 70vh"),
  newKey("anykey39", "").wait(),
  getVoiceRecorder("prac-2-2_" + subject_id).stop(),
  getText("prac-2-2-remember").remove(),
  newText(
    "prac-2-2-answer",
    "The chef above the spoon is drowning.<br><br>Press to proceed"
  )
    .css({ "font-size": bodyFontSize, "text-align": "center" })
    .center()
    .print("center at 50vw", "middle at 70vh"),
  newKey("anykey40", "").wait()
).setOption("hideProgressBar", true);

newTrial(
  "prac-2-3-ready",
  newText("prac-2-3-ready-title", "READY?")
    .css({ "font-size": headerFontSize, "text-align": "center" })
    .center()
    .bold()
    .print(),
  newText("prac-2-3-ready-body", "<br><br>PRESS ANY KEY TO PROCEED")
    .css({ "font-size": bodyFontSize, "text-align": "center" })
    .center()
    .print(),
  newKey("anykey41", "").wait()
);

newTrial(
  "prac-2-3",
  newVoiceRecorder("prac-2-3_" + subject_id).record(),
  newImage("prac-2-3", "prac-2-3.jpg")
    .css(trialImage)
    .center()
    .print("center at 55vw", "middle at 40vh"),
  newTimer(2000).start().wait(),
  newText(
    "prac-2-3-remember",
    "Remember to press to see the answer after giving your description"
  )
    .css({ "font-size": bodyFontSize, "text-align": "center" })
    .center()
    .print("center at 50vw", "middle at 75vh"),
  newKey("anykey42", "").wait(),
  getVoiceRecorder("prac-2-3_" + subject_id).stop(),
  getText("prac-2-3-remember").remove(),
  newText(
    "prac-2-3-answer",
    "The ballerina above the guitars is running.<br><br>Press to proceed"
  )
    .css({ "font-size": bodyFontSize, "text-align": "center" })
    .center()
    .print("center at 50vw", "middle at 75vh"),
  newKey("anykey43", "").wait()
).setOption("hideProgressBar", true);

newTrial(
  "prac-2-4-ready",
  newText("prac-2-4-ready-title", "READY?")
    .css({ "font-size": headerFontSize, "text-align": "center" })
    .center()
    .bold()
    .print(),
  newText("prac-2-4-ready-body", "<br><br>PRESS ANY KEY TO PROCEED")
    .css({ "font-size": bodyFontSize, "text-align": "center" })
    .center()
    .print(),
  newKey("anykey44", "").wait()
);

newTrial(
  "prac-2-4",
  newVoiceRecorder("prac-2-4_" + subject_id).record(),
  newImage("prac-2-4", "prac-2-4.jpg")
    .css(trialImage)
    .center()
    .print("center at 55vw", "middle at 40vh"),
  newTimer(2000).start().wait(),
  newText(
    "prac-2-4-remember",
    "Remember to press to see the answer after giving your description"
  )
    .css({ "font-size": bodyFontSize, "text-align": "center" })
    .center()
    .print("center at 50vw", "middle at 75vh"),
  newKey("anykey45", "").wait(),
  getVoiceRecorder("prac-2-4_" + subject_id).stop(),
  getText("prac-2-4-remember").remove(),
  newText(
    "prac-2-4-answer",
    "The girls below the castle are standing.<br><br>Press to proceed"
  )
    .css({ "font-size": bodyFontSize, "text-align": "center" })
    .center()
    .print("center at 50vw", "middle at 75vh"),
  newKey("anykey46", "").wait()
).setOption("hideProgressBar", true);

newTrial(
  "prac-2-fin",
  newText("prac-2-fin-title", "Practice 2 Complete!")
    .css({ "font-size": headerFontSize, "text-align": "center" })
    .center()
    .bold()
    .print(),
  newText("prac-2-fin-body", "<br><br>PRESS ANY KEY TO PROCEED")
    .css({ "font-size": bodyFontSize, "text-align": "center" })
    .center()
    .print(),
  newKey("anykey47", "").wait()
);

// PRAC3

newTrial(
  "prac-3-intro",
  newText(
    "prac-3-body",
    "This is going to be the last practice session! Now, you will try to describe the scene faster." +
      "<p>First, you will see a cross in the middle of the screen. After the cross, " +
      "words will appear, and slightly after that you will see the scene and hear a click sound." +
      "<p><b>The moment you hear the click</b>, you should start describing the scene " +
      "that is marked with a red arrow by talking out loud. " +
      "Don't forget to use words like <b>above</b> or <b>below</b> to make it clear which scene you are describing." +
      "<b>Only mention the item directly above or below the scene marked with a red arrow.</b>" +
      "<p>You will be expected to provide a description <b>within 5 seconds</b> after you hear the click. " +
      "The correct description will be shown to you when the time is up. " +
      "Press any key to move on to the next scene. " +
      "<p>Press any key when you are ready for the last practice session with the new time limit."
  )
    .css({ "font-size": bodyFontSize, "text-align": "center" })
    .center()
    .print(),
  newTimer(300).start().wait(),
  newAudio("PracAudio3", "PracAudio3.m4a").play(), // The text above
  newTimer(1000).start().wait(),
  newKey("anykey48", "").wait(),
  getAudio("PracAudio3").wait("first")
);

newTrial(
  "prac-3-1-ready",
  newText("prac-3-1-ready-title", "READY?")
    .css({ "font-size": headerFontSize, "text-align": "center" })
    .center()
    .bold()
    .print(),
  newText("prac-3-1-ready-body", "<br><br>PRESS ANY KEY TO PROCEED")
    .css({ "font-size": bodyFontSize, "text-align": "center" })
    .center()
    .print(),
  newKey("anykey49", "").wait()
);

newTrial(
  "prac-3-1",
  // Present Cross
  newText("cross-3-1", "+")
    .css({ "font-size": crossFontSize })
    .print("center at 50vw", "middle at 40vh"),
  // Cross Timer
  newTimer("cross-3-1", crossTime).start().wait(),
  // Remove Cross
  getText("cross-3-1").remove(),

  // Introduce Elements
  newImage("prac-3-1-words", "prac-3-1-words.jpg").css(trialImage), //drink
  newImage("prac-3-1-pictureWords", "prac-3-1-pictureWords.jpg").css(
    trialImage
  ),
  newImage("prac-3-1-picture", "prac-3-1.jpg").css(trialImage),

  // Present Distractors
  newCanvas("prac-3-1-wordsCanvas", 1024, 768)
    .add(0, 0, getImage("prac-3-1-words"))
    .print("center at 55vw", "middle at 50vh"),

  // Wait for distractorOnlyTime
  newTimer("prac-3-1-distractorOnly", distractorOnlyTime).start().wait(),

  // Present Picture
  getCanvas("prac-3-1-wordsCanvas").remove(),
  newCanvas("prac-3-1-pictureWordsCanvas", 1024, 768)
    .add(0, 0, getImage("prac-3-1-pictureWords"))
    .print("center at 55vw", "middle at 50vh"),

  // Sound "click"
  newAudio("prac-3-1-click", "click.m4a").play().wait(),
  // Start Recording
  newMediaRecorder("prac-3-1_" + subject_id, "audio").record(),
  // Wait for distractorTotalTime - distractorOnlyTime
  newTimer("prac-3-1-distwithpic", distractorTotalTime - distractorOnlyTime) //1850
    .start()
    .wait(),
  // Remove distractors
  getCanvas("prac-3-1-pictureWordsCanvas").remove(),
  newCanvas("prac-3-1-pictureCanvas", 1024, 768)
    .add(0, 0, getImage("prac-3-1-picture"))
    .print("center at 55vw", "middle at 50vh"),
  // Wait for pictureOnlyTime
  newTimer("prac-3-1-pictureOnly", pictureOnlyTime).start().wait(), //2850
  // Stop Recording
  getMediaRecorder("prac-3-1_" + subject_id).stop(),
  // Next Trial
  getCanvas("prac-3-1-pictureCanvas").remove(),
  newText("Press any key to proceed")
    .css({ "font-size": proceedFontSize })
    .print("center at 50vw", "middle at 40vh"),
  newKey("anykey50", "").wait()
).setOption("hideProgressBar", true);

newTrial(
  "prac-3-2-ready",
  newText("prac-3-2-ready-title", "READY?")
    .css({ "font-size": headerFontSize, "text-align": "center" })
    .center()
    .bold()
    .print(),
  newText("prac-3-2-ready-body", "<br><br>PRESS ANY KEY TO PROCEED")
    .css({ "font-size": bodyFontSize, "text-align": "center" })
    .center()
    .print(),
  newKey("anykey51", "").wait()
);

newTrial(
  "prac-3-2",
  // Present Cross
  newText("cross-3-2", "+")
    .css({ "font-size": crossFontSize })
    .print("center at 50vw", "middle at 40vh"),
  // Cross Timer
  newTimer("cross-3-2", crossTime).start().wait(),
  // Remove Cross
  getText("cross-3-2").remove(),

  // Introduce Elements
  newImage("prac-3-2-words", "prac-3-2-words.jpg").css(trialImage), //drink
  newImage("prac-3-2-pictureWords", "prac-3-2-pictureWords.jpg").css(
    trialImage
  ),
  newImage("prac-3-2-picture", "prac-3-2.jpg").css(trialImage),

  // Present Distractors
  newCanvas("prac-3-2-wordsCanvas", 1024, 768)
    .add(0, 0, getImage("prac-3-2-words"))
    .print("center at 55vw", "middle at 50vh"),

  // Wait for distractorOnlyTime
  newTimer("prac-3-2-distractorOnly", distractorOnlyTime).start().wait(),

  // Present Picture
  getCanvas("prac-3-2-wordsCanvas").remove(),
  newCanvas("prac-3-2-pictureWordsCanvas", 1024, 768)
    .add(0, 0, getImage("prac-3-2-pictureWords"))
    .print("center at 55vw", "middle at 50vh"),

  // Sound "click"
  newAudio("prac-3-2-click", "click.m4a").play().wait(),
  // Start Recording
  newMediaRecorder("prac-3-2_" + subject_id, "audio").record(),
  // Wait for distractorTotalTime - distractorOnlyTime
  newTimer("prac-3-2-distwithpic", distractorTotalTime - distractorOnlyTime) //1850
    .start()
    .wait(),
  // Remove distractors
  getCanvas("prac-3-2-pictureWordsCanvas").remove(),
  newCanvas("prac-3-2-pictureCanvas", 1024, 768)
    .add(0, 0, getImage("prac-3-2-picture"))
    .print("center at 55vw", "middle at 50vh"),
  // Wait for pictureOnlyTime
  newTimer("prac-3-2-pictureOnly", pictureOnlyTime).start().wait(), //2850
  // Stop Recording
  getMediaRecorder("prac-3-2_" + subject_id).stop(),
  // Next Trial
  getCanvas("prac-3-2-pictureCanvas").remove(),
  newText("Press any key to proceed")
    .css({ "font-size": proceedFontSize })
    .print("center at 50vw", "middle at 40vh"),
  newKey("anykey52", "").wait()
).setOption("hideProgressBar", true);

newTrial(
  "prac-3-3-ready",
  newText("prac-3-3-ready-title", "READY?")
    .css({ "font-size": headerFontSize, "text-align": "center" })
    .center()
    .bold()
    .print(),
  newText("prac-3-3-ready-body", "<br><br>PRESS ANY KEY TO PROCEED")
    .css({ "font-size": bodyFontSize, "text-align": "center" })
    .center()
    .print(),
  newKey("anykey53", "").wait()
);

newTrial(
  "prac-3-3",
  // Present Cross
  newText("cross-3-3", "+")
    .css({ "font-size": crossFontSize })
    .print("center at 50vw", "middle at 40vh"),
  // Cross Timer
  newTimer("cross-3-3", crossTime).start().wait(),
  // Remove Cross
  getText("cross-3-3").remove(),

  // Introduce Elements
  newImage("prac-3-3-words", "prac-3-3-words.jpg").css(trialImage), //drink
  newImage("prac-3-3-pictureWords", "prac-3-3-pictureWords.jpg").css(
    trialImage
  ),
  newImage("prac-3-3-picture", "prac-3-3.jpg").css(trialImage),

  // Present Distractors
  newCanvas("prac-3-3-wordsCanvas", 1024, 768)
    .add(0, 0, getImage("prac-3-3-words"))
    .print("center at 55vw", "middle at 50vh"),

  // Wait for distractorOnlyTime
  newTimer("prac-3-3-distractorOnly", distractorOnlyTime).start().wait(),

  // Present Picture
  getCanvas("prac-3-3-wordsCanvas").remove(),
  newCanvas("prac-3-3-pictureWordsCanvas", 1024, 768)
    .add(0, 0, getImage("prac-3-3-pictureWords"))
    .print("center at 55vw", "middle at 50vh"),

  // Sound "click"
  newAudio("prac-3-3-click", "click.m4a").play().wait(),
  // Start Recording
  newMediaRecorder("prac-3-3_" + subject_id, "audio").record(),
  // Wait for distractorTotalTime - distractorOnlyTime
  newTimer("prac-3-3-distwithpic", distractorTotalTime - distractorOnlyTime) //1850
    .start()
    .wait(),
  // Remove distractors
  getCanvas("prac-3-3-pictureWordsCanvas").remove(),
  newCanvas("prac-3-3-pictureCanvas", 1024, 768)
    .add(0, 0, getImage("prac-3-3-picture"))
    .print("center at 55vw", "middle at 50vh"),
  // Wait for pictureOnlyTime
  newTimer("prac-3-3-pictureOnly", pictureOnlyTime).start().wait(), //2850
  // Stop Recording
  getMediaRecorder("prac-3-3_" + subject_id).stop(),
  // Next Trial
  getCanvas("prac-3-3-pictureCanvas").remove(),
  newText("Press any key to proceed")
    .css({ "font-size": proceedFontSize })
    .print("center at 50vw", "middle at 40vh"),
  newKey("anykey54", "").wait()
).setOption("hideProgressBar", true);

newTrial(
  "prac-3-4-ready",
  newText("prac-3-4-ready-title", "READY?")
    .css({ "font-size": headerFontSize, "text-align": "center" })
    .center()
    .bold()
    .print(),
  newText("prac-3-4-ready-body", "<br><br>PRESS ANY KEY TO PROCEED")
    .css({ "font-size": bodyFontSize, "text-align": "center" })
    .center()
    .print(),
  newKey("anykey55", "").wait()
);

newTrial(
  "prac-3-4",
  // Present Cross
  newText("cross-3-4", "+")
    .css({ "font-size": crossFontSize })
    .print("center at 50vw", "middle at 40vh"),
  // Cross Timer
  newTimer("cross-3-4", crossTime).start().wait(),
  // Remove Cross
  getText("cross-3-4").remove(),

  // Introduce Elements
  newImage("prac-3-4-words", "prac-3-4-words.jpg").css(trialImage), //drink
  newImage("prac-3-4-pictureWords", "prac-3-4-pictureWords.jpg").css(
    trialImage
  ),
  newImage("prac-3-4-picture", "prac-3-4.jpg").css(trialImage),

  // Present Distractors
  newCanvas("prac-3-4-wordsCanvas", 1024, 768)
    .add(0, 0, getImage("prac-3-4-words"))
    .print("center at 55vw", "middle at 50vh"),

  // Wait for distractorOnlyTime
  newTimer("prac-3-4-distractorOnly", distractorOnlyTime).start().wait(),

  // Present Picture
  getCanvas("prac-3-4-wordsCanvas").remove(),
  newCanvas("prac-3-4-pictureWordsCanvas", 1024, 768)
    .add(0, 0, getImage("prac-3-4-pictureWords"))
    .print("center at 55vw", "middle at 50vh"),

  // Sound "click"
  newAudio("prac-3-4-click", "click.m4a").play().wait(),
  // Start Recording
  newMediaRecorder("prac-3-4_" + subject_id, "audio").record(),
  // Wait for distractorTotalTime - distractorOnlyTime
  newTimer("prac-3-4-distwithpic", distractorTotalTime - distractorOnlyTime) //1850
    .start()
    .wait(),
  // Remove distractors
  getCanvas("prac-3-4-pictureWordsCanvas").remove(),
  newCanvas("prac-3-4-pictureCanvas", 1024, 768)
    .add(0, 0, getImage("prac-3-4-picture"))
    .print("center at 55vw", "middle at 50vh"),
  // Wait for pictureOnlyTime
  newTimer("prac-3-4-pictureOnly", pictureOnlyTime).start().wait(), //2850
  // Stop Recording
  getMediaRecorder("prac-3-4_" + subject_id).stop(),
  // Next Trial
  getCanvas("prac-3-4-pictureCanvas").remove(),
  newText("Press any key to proceed")
    .css({ "font-size": proceedFontSize })
    .print("center at 50vw", "middle at 40vh"),
  newKey("anykey56", "").wait()
).setOption("hideProgressBar", true);

// TRIAL =======================

newTrial(
  "exp-start",
  newText("exp-start-title", "Time to start the experiment!")
    .css({ "font-size": headerFontSize, "text-align": "center" })
    .center()
    .bold()
    .print(),
  newText(
    "exp-start-body",
    "<p>Before continuing, please double-check " +
      "that you are in a quiet environment with minimal or no background noise." +
      "<p>You can press any key to start the experiment."
  )
    .css({ "font-size": bodyFontSize, "text-align": "center" })
    .center()
    .print(),
  newTimer(300).start().wait(),
  newAudio("PracAudio5", "PracAudio5.m4a").play(),
  // The text above
  newTimer(1000).start().wait(),
  newKey("anykey57", "").wait(),
  getAudio("PracAudio5").wait("first")
);

//trials
var trial = (label) => (row) => {
  return newTrial(
    label,
    // Present Cross
    newText("cross", "+")
      .css({ "font-size": crossFontSize })
      .print("center at 50vw", "middle at 40vh"),
    // Cross Timer
    newTimer("cross", crossTime).start().wait(),
    // Remove Cross
    getText("cross").remove(),

    // Introduce Elements
    newImage(
      "trialWords",
      row.trialtype + "_" + row.head + "_" + row.distractor + ".jpg"
    ).css(trialImage),
    newImage(
      "trialPictureWords",
      row.trialtype +
        "_" +
        row.head +
        row.type +
        "_" +
        row.head_number +
        row.np_number +
        row.distractor +
        ".jpg"
    ).css(trialImage),
    newImage(
      "trialpicture",
      row.trialtype +
        "_" +
        row.head +
        row.type +
        "_" +
        row.head_number +
        row.np_number +
        ".jpg"
    ).css(trialImage),

    // Present Distractors
    newCanvas("wordCanvas", 1024, 768)
      .add(0, 0, getImage("trialWords"))
      .print("center at 50vw", "middle at 50vh"),
    // Wait for distractorOnlyTime
    newTimer("distractorOnly", distractorOnlyTime).start().wait(),

    // Present Picture
    getCanvas("wordCanvas").remove(),
    newCanvas("pictureWordCanvas", 1024, 768)
      .add(0, 0, getImage("trialPictureWords"))
      .print("center at 50vw", "middle at 50vh"),

    // Sound "click"
    newAudio("click_prac", "click.m4a").play().wait(),
    // Start Recording
    newMediaRecorder(
      row.trialtype +
        "_" +
        row.head +
        row.type +
        "_" +
        row.head_number +
        row.np_number +
        "_" +
        subject_id,
      "audio"
    ).record(),
    // Wait for distractorTotalTime - distractorOnlyTime
    newTimer("distwithpic", distractorTotalTime - distractorOnlyTime) //1850
      .start()
      .wait(),
    // Remove distractors
    getCanvas("pictureWordCanvas").remove(),
    newCanvas("pictureCanvas", 1024, 768)
      .add(0, 0, getImage("trialpicture"))
      .print("center at 50vw", "middle at 50vh"),
    // Wait for pictureOnlyTime
    newTimer("pictureOnly", pictureOnlyTime).start().wait(), //2850
    // Stop Recording
    getMediaRecorder(
      row.trialtype +
        "_" +
        row.head +
        row.type +
        "_" +
        row.head_number +
        row.np_number +
        "_" +
        subject_id
    ).stop(),
    // Next Trial
    getCanvas("pictureCanvas").remove(),
    newText("Press any key to proceed")
      .css({ "font-size": proceedFontSize })
      .print("center at 50vw", "middle at 40vh"),
    newKey("").wait(),
    getVar("type").set(row.trialtype),
    getVar("head").set(row.head),
    getVar("verb_type").set(row.type),
    getVar("itemnum").set(row.id),
    getVar("distractor").set(row.distractor),
    getVar("distractor_type").set(row.distractor_type),
    getVar("np_number").set(row.np_number)
  ).setOption("hideProgressBar", true);
};

Template("trial_ballerina.csv", trial("trial_ballerina"));
Template("trial_boy.csv", trial("trial_boy"));
Template("trial_chef.csv", trial("trial_chef"));
Template("trial_clown.csv", trial("trial_clown"));
Template("trial_cowboy.csv", trial("trial_cowboy"));
Template("trial_dog.csv", trial("trial_dog"));
Template("trial_monkey.csv", trial("trial_monkey"));
Template("trial_octopus.csv", trial("trial_octopus"));
Template("trial_penguin.csv", trial("trial_penguin"));
Template("trial_pirate.csv", trial("trial_pirate"));
Template("trial_rabbit.csv", trial("trial_rabbit"));
Template("trial_snail.csv", trial("trial_snail"));
Template("control_baby.csv", trial("control_baby"));
Template("control_girl.csv", trial("control_girl"));
Template("control_man.csv", trial("control_man"));
Template("control_woman.csv", trial("control_woman"));

newTrial(
  "break",
  newText(
    "Let's take a short break! Press any key to continue when you are ready."
  )
    .css({ "font-size": headerFontSize })
    .print("center at 50vw", "middle at 40vh"),
  newKey("anykey58", "").wait()
);

// EXIT =================================


// DEMO PAGES =====================================================================
newTrial(
  "demo-intro",
  newText(
    "<p><b>Demo of Experiment 1</b></p>" +
      "<p>This is a demo of Experiment 1 in Turk and Phillips, a study of subject-verb agreement in sentence production.</p>" +
      "<p>The task records your voice in the browser. Recordings and answers are not sent anywhere " +
      "and are deleted when you close this tab.</p>"
  ).print(),
  newButton("start", "Start the demo").print().wait()
);

newTrial(
  "end",
  newText(
    "<p><b>This is the end of the demo.</b></p>" +
      "<p>Thank you for trying it. Nothing was sent to a server. You may close this tab.</p>"
  ).print(),
  newButton("wait-forever").wait() // never printed, so the demo stays on this page
);
