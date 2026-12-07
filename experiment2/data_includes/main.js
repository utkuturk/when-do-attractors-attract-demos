PennController.ResetPrefix(null); // Initiates PennController
PennController.DebugOff(); // turn off debugger

// PUBLIC DEMO ====================================================================
// No consent form, demographics or participant IDs, and nothing leaves the browser:
// the demo stops on its last page ("end"), before PennController would upload the
// recordings or send the results. To collect data, set UPLOAD_URL to your own
// recording server and end the Sequence with SendResults().
const UPLOAD_URL = "https://example.com/recordings"; // placeholder, never contacted
PennController.SetCounter("setcounter");



Sequence(
  "setcounter",
  "demo-intro",
  "intro",
  "recording",
  "recording_test",
  startsWith("inst-"),
  "preloadTrial",
  sepWithN("break", randomize("habituation"), 8),
  startsWith("prac-"),
  randomize(startsWith("pres-")),
  "exp-start",
  sepWithN(
    "break",
    rshuffle(
        "trial_ballerina",
        "trial_chef",
        "trial_clown",
        "trial_cowboy",
        "trial_dog",
        "trial_boy",
        "trial_monkey",
        "trial_octopus",
        "trial_penguin",
        "trial_pirate",
        "trial_rabbit",
        "trial_snail"
    ),
    20
  ),
  "end"
);

// VARIABLES & FUNCTIONS=======================




// Images and audio are in chunk_includes.


InitiateRecorder(
  UPLOAD_URL,
  "<p><b>This study records your voice responses.</b></p>" +
    "<p>Please allow microphone access when prompted, then continue.</p>",
)
  .label("recording")
  .consent("I consent to audio recording for this study.");
var fname = "exp2_same_verb.csv";
var hideProgressBar = true;
var headerFontSize = "36";
var bodyFontSize = "22";
var crossFontSize = "70";
var proceedFontSize = "30";
var HabitProceedTimeOut = 20000;
const ProceedTimeOut = 7000;
var feedbackFontSize = "36";
var crossTime = 500;
var soa = 150;
var explore = 1000;
var square = 500;
var nosquare = 3500;
var nodist = 2150;
//var nosquare = 650;
//var nodist = 3150;
//let showProgressBar = false;

var underline_blank = {
  outline: "none",
  resize: "none",
  border: "0",
  padding: "0",
  margin: "0",
  "margin-left": "1ex",
  "margin-right": "1ex",
  "vertical-align": "-.33em",
  "background-color": "white",
  "border-bottom": "2px solid black",
  display: "inline",
};
var pageCss = {
  overflow: "auto",
  padding: "1em",
  "box-shadow": "4px 4px 2px #cacfd2",
  border: "1px solid #cacfd2",
  "border-radius": "2em",
};

var textCss = {
  "text-align": "center",
  margin: "0 auto",
  // "width": "50em"
};

var buttonCss = {
  "background-color": "#E03A3E",
  color: "white",
  "font-size": "1.25em",
  padding: "0.5em",
  "border-radius": "0.25em",
  // "width": "4em",
  margin: "0 auto",
  "text-align": "center",
  border: "none", // Remove default button border
  display: "block", // To center the button
};
var header = { "font-size": headerFontSize, "text-align": "center" };
var trialImage = { width: "90%" };
// Define a function to generate subject IDs which is a squence of 4 letters
// The ID is used to name the recording files
function getRandomStr() {
  const LENGTH = 8;
  const SOURCE = "abcdefghijklmnopqrstuvwxyz";
  let result = "";

  for (let i = 0; i < LENGTH; i++) {
    result += SOURCE[Math.floor(Math.random() * SOURCE.length)];
  }
  return result;
}
// Generate a subject ID
const s = getRandomStr();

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

CheckPreloaded().label("preloadTrial"); // Change this to preload all

Header(
  newVar("head").global(), //Header(newVar("Preamble").global());
  newVar("verb_type").global(), //Header(newVar("Condition").global());
  newVar("distractor").global(), //Header(newVar("FillerType").global());
  newVar("distractor_type").global(), //Header(newVar("ItemNumber").global());
  newVar("head_number").global(),
  newVar("itemnum").global(),
  newVar("attractor_number").global(),
  newVar("canvasPosition").global(),
  newVar("trialNum").global()
)
  .log("head", getVar("head"))
  .log("verb_type", getVar("verb_type"))
  .log("itemnum", getVar("itemnum"))
  .log("attractor_number", getVar("attractor_number"))
  .log("head_number", getVar("head_number"))
  .log("canvasPosition", getVar("canvasPosition"))
  .log("trialNum", getVar("trialNum"));

newTrial(
  "intro",
  newText(
    "welcome-body",
    "<center><b>Welcome!</b></center>" +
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
      "<li>You were able to record yourself and listen to your recording.</li>" +
      "<li>If you have a slow internet connection, we suggest waiting on the first couple pages and not rushing through the instructions part of the experiment.</li></ol>"
  ),
  newCanvas("welcome-page", 1500, 550)
    .add(100, 20, newImage("umd_ling.png").size("60%", "auto"))
    .add(0, 120, getText("welcome-body"))
    .cssContainer(pageCss)
    .print(),
  newText("<p>").print(),
  newButton("CONTINUE").bold().css(buttonCss).print().wait()
).setOption("hideProgressBar", true);

// RECORDER=======================

newTrial(
  "recording_test",
  newText(
    "audio-body1",
    "<b>This experiment involves audio recording. " +
      "Before you start the experiment, please test your recording.</b>" +
      "<p> Please record yourself saying the sentence 'This is a test' (this recording will be saved). " +
      "To start the recording, press the Record button below. " +
      "To stop the recording, press it again. " +
      "To test whether your voice was recorded, click the play button."
  ).css(textCss),
  newVoiceRecorder(s + "_test-recorder").center(),
  newText(
    "audio-body2",
    "Make sure you can hear your voice clearly in the playback before you continue. " +
      "<b>Please do not hesitate to test recording yourself multiple times to adjust your volume, " +
      "and make sure you can hear your voice clearly in the playback before you continue.</b>" +
      "<p> During the experiment, recordings will start and stop automatically. " +
      "There is a notification at the top of the page that will indicate when audio is being recorded." +
      "<p> <i>Note: The experiment introduction will involve audio, " +
      "so please leave your computer audio on during the experiment " +
      "(listening through headphones is okay). </i>"
  ).css(textCss),
  newCanvas("audio-page", 1500, 500)
    .add(100, 20, newImage("umd_ling.png").size("60%", "auto"))
    .add(0, 120, getText("audio-body1"))
    .add(0, 230, getVoiceRecorder(s + "_test-recorder"))
    .add(0, 300, getText("audio-body2"))
    .cssContainer(pageCss)
    .print(),
  newText("<p>").print(),
  newButton("CONTINUE")
    .bold()
    .css(buttonCss)
    .print()
    .wait(
      getVoiceRecorder(s + "_test-recorder")
        .test.recorded()
        // .failure(
        //   newText("Please test your audio recording before continuing!")
        //     .color("red")
        //     .print()
        // )
        .and(
          getVoiceRecorder(s + "_test-recorder")
            .test.hasPlayed()
            .failure(
              newText(
                "Please make sure you tested your audio recording and listened to your recording before continuing!"
              )
                .settings.color("red")
                .print()
            )
        )
    )
).setOption("hideProgressBar", true);



// ////////////////////////////
newTrial(
  "inst-1",
  newText(
    "inst-1-body",
    " <p>Please read this instruction carefully! </p>" +
      "<p>In each trial in this experiment, you will see two scenes at a time divided by a ruler. " +
      // "Each scene will have a superimposed word on the scene." + // no distractors
      "After a brief moment, one of the scenes will be marked with a red square and you will hear a click sound." +
      "Your task is to <b> describe the scene that is marked with a red square aloud." +
      "You should start describing the scene as soon as  you hear the click sound. " +
      "You are given 5 seconds to describe the scene aloud. </b> </p>" +
      "The scenes will be described using 7-word long sentence, " +
      "such as '<b>The women by the tomato are sunbathing.</b>'' See an example below. </p>"
  ),
  newText(
    "inst-1-body-2",
    "<p> <i>We understand this is not an easy task. So no need to worry if you are not perfect. </i>" +
      "Click 'Continue' to see the example in action.</p>"
  ),
  newCanvas("inst-1-page", 1500, 570)
    .add(100, 20, newImage("umd_ling.png").size("60%", "auto"))
    .add(0, 120, getText("inst-1-body"))
    .add(0, 360, newImage("pres-3-1.jpg").size("50%", "auto").center())
    .add(0, 360, newCanvas("pracsquare", 145, 145).css("border", "solid 5px red"))
    .add(0, 500, getText("inst-1-body-2"))
    .cssContainer(pageCss)
    .print(),
  newText("<p>").print(),
  newButton("CONTINUE").bold().css(buttonCss).print().wait()
);

newTrial(
  "inst-2a",
  // READY?
  newText("inst-2" + "-ready-title", "READY?")
    .css({ "font-size": headerFontSize, "text-align": "center" })
    .center()
    .bold()
    .print(),
  newText("inst-2" + "-ready-body", "<br><br>PRESS ANY KEY TO PROCEED")
    .css({ "font-size": bodyFontSize, "text-align": "center" })
    .center()
    .print(),
  newKey("anykey21", "").wait(),
  getText("inst-2" + "-ready-title").remove(),
  getText("inst-2" + "-ready-body").remove(),
  // Present Cross
  newText("cross-3", "+")
    .css({ "font-size": crossFontSize })
    .print("center at 50vw", "middle at 40vh"),
  // Cross Timer
  newTimer("cross-3", crossTime).start().wait(),
  // Remove Cross
  getText("cross-3").remove(),
  // Introduce Elements
  newCanvas("prac-3-1" + "-square", 300, 300).css("border", "solid 5px red"),
  // newImage("prac-3-1" + "-d", "prac-3-1" + "-words.jpg"), // no distractors
  newImage("prac-3-1" + "-p", "pres-3-1" + ".jpg"),
  // newImage("prac-3-1" + "-pw", "prac-3-1" + "-pw.jpg"),
  // newImage("prac-3-1" + "pw2", "prac-3-1" + "-pw.jpg"),

  // // Present Distractors
  // newCanvas("prac-3-1" + "dCanvas", 600, 300)
  //   .add("center at 50%", "middle at 50%", getImage("prac-3-1" + "-d"))
  //   .print("center at 50vw", "middle at 50vh"),
  // // Wait for soa
  // newTimer("soa-3", soa).start().wait(),
  // getCanvas("prac-3-1" + "dCanvas").remove(),

  // Present Picture
  newCanvas("prac-3-1" + "pwCanvas", 600, 300)
    .add("center at 50%", "middle at 50%", getImage("prac-3-1" + "-p"))
    .print("center at 50vw", "middle at 50vh"),
  newTimer("explore-3", explore).start().wait(),
  getCanvas("prac-3-1" + "pwCanvas").remove(),
  // getImage("pw").remove(),
  // Random Selection
  newVar("is_Left_print-3", 1 > 1)
    .test.is(true)
    .success(
      newCanvas("pwnowCanvasLeft-3", 600, 300)
        .add("center at 50%", "middle at 50%", getImage("prac-3-1" + "-p"))
        .add(
          "center at 25%",
          "middle at 50%",
          getCanvas("prac-3-1" + "-square")
        )
        .print("center at 50vw", "middle at 50vh")
    ),

  newVar("is_Right_print-3", 1 < 2)
    .test.is(true)
    .success(
      newCanvas("pwnowCanvasRight-3", 600, 300)
        .add("center at 50%", "middle at 50%", getImage("prac-3-1" + "-p"))
        .add(
          "center at 75%",
          "middle at 50%",
          getCanvas("prac-3-1" + "-square")
        )
        .print("center at 50vw", "middle at 50vh")
    ),

  newAudio("click_prac", "click.wav").play().wait(),
  newText(
    "inst-2-text",
    "Say aloud: <br> <b>The women by the strawberry are sunbathing.</b>"
  )
    .css({ "font-size": bodyFontSize, "text-align": "center", color: "red" })
    .print("center at 50vw", "middle at 72vh"),
  // Start Recording
  // newMediaRecorder(i.id + "_" + s, "audio").record(),

  newTimer("square-3", square).start().wait(),
  newVar("is_Left_delete-3", 1 > 1)
    .test.is(true)
    .success(getCanvas("pwnowCanvasLeft-3").remove()),

  newVar("is_Right_delete-3", 1 < 2)
    .test.is(true)
    .success(getCanvas("pwnowCanvasRight-3").remove()),

  newCanvas("prac-3-1" + "pwCanvas2", 600, 300)
    .add("center at 50%", "middle at 50%", getImage("prac-3-1" + "-p"))
    .print("center at 50vw", "middle at 50vh"),

  newTimer("nosquare-3", nosquare).start().wait(),
  getCanvas("prac-3-1" + "pwCanvas2").remove(),
  getText("inst-2-text").remove(),
  // getVoiceRecorder("prac-3-1" + "_" + s).stop(),

  newText("inst-2" + "proceed", "Press any key to proceed")
    .css({ "font-size": proceedFontSize })
    .print("center at 50vw", "middle at 40vh"),
  newKey("anykey50", "").wait(),
  getText("inst-2" + "proceed").remove(),

  getVar("head").set("inst-2a"),
  getVar("verb_type").set("inst-2a"),
  getVar("itemnum").set("inst-2a"),
  getVar("distractor").set("inst-2a"),
  getVar("distractor_type").set("inst-2a"),
  getVar("head_number").set("inst-2a"),
  getVar("attractor_number").set("inst-2a")
).setOption("hideProgressBar", true);

newTrial(
  "inst-2b",
  // READY?
  newText("inst-2b" + "-ready-title", "READY?")
    .css({ "font-size": headerFontSize, "text-align": "center" })
    .center()
    .bold()
    .print(),
  newText("inst-2b" + "-ready-body", "<br><br>PRESS ANY KEY TO PROCEED")
    .css({ "font-size": bodyFontSize, "text-align": "center" })
    .center()
    .print(),
  newKey("anykey21b", "").wait(),
  getText("inst-2b" + "-ready-title").remove(),
  getText("inst-2b" + "-ready-body").remove(),
  // Present Cross
  newText("cross-3b", "+")
    .css({ "font-size": crossFontSize })
    .print("center at 50vw", "middle at 40vh"),
  // Cross Timer
  newTimer("cross-3b", crossTime).start().wait(),
  // Remove Cross
  getText("cross-3b").remove(),
  // Introduce Elements
  newCanvas("prac-3-2" + "-square", 300, 300).css("border", "solid 5px red"),
  // newImage("prac-3-1" + "-d", "prac-3-1" + "-words.jpg"), // no distractors
  newImage("prac-3-2" + "-p", "pres-3-2" + ".jpg"),
  // newImage("prac-3-1" + "-pw", "prac-3-1" + "-pw.jpg"),
  // newImage("prac-3-1" + "pw2", "prac-3-1" + "-pw.jpg"),

  // // Present Distractors
  // newCanvas("prac-3-1" + "dCanvas", 600, 300)
  //   .add("center at 50%", "middle at 50%", getImage("prac-3-1" + "-d"))
  //   .print("center at 50vw", "middle at 50vh"),
  // // Wait for soa
  // newTimer("soa-3", soa).start().wait(),
  // getCanvas("prac-3-1" + "dCanvas").remove(),

  // Present Picture
  newCanvas("prac-3-2" + "pwCanvas", 600, 300)
    .add("center at 50%", "middle at 50%", getImage("prac-3-2" + "-p"))
    .print("center at 50vw", "middle at 50vh"),
  newTimer("explore-3b", explore).start().wait(),
  getCanvas("prac-3-2" + "pwCanvas").remove(),
  // getImage("pw").remove(),
  // Random Selection
  newVar("is_Left_print-3b", 2 > 1)
    .test.is(true)
    .success(
      newCanvas("pwnowCanvasLeft-3b", 600, 300)
        .add("center at 50%", "middle at 50%", getImage("prac-3-2" + "-p"))
        .add(
          "center at 25%",
          "middle at 50%",
          getCanvas("prac-3-2" + "-square")
        )
        .print("center at 50vw", "middle at 50vh")
    ),

  newVar("is_Right_print-3b", 2 < 2)
    .test.is(true)
    .success(
      newCanvas("pwnowCanvasRight-3b", 600, 300)
        .add("center at 50%", "middle at 50%", getImage("prac-3-2" + "-p"))
        .add(
          "center at 75%",
          "middle at 50%",
          getCanvas("prac-3-2" + "-square")
        )
        .print("center at 50vw", "middle at 50vh")
    ),

  newAudio("click_pracb", "click.wav").play().wait(),
  newText(
    "inst-2-textb",
    "Say aloud: <br> <b>The women by the tomato are sunbathing.</b>"
  )
    .css({ "font-size": bodyFontSize, "text-align": "center", color: "red" })
    .print("center at 50vw", "middle at 72vh"),
  // Start Recording
  // newMediaRecorder(i.id + "_" + s, "audio").record(),

  newTimer("square-3b", square).start().wait(),
  newVar("is_Left_delete-3b", 2 > 1)
    .test.is(true)
    .success(getCanvas("pwnowCanvasLeft-3b").remove()),

  newVar("is_Right_delete-3b", 2 < 2)
    .test.is(true)
    .success(getCanvas("pwnowCanvasRight-3b").remove()),

  newCanvas("prac-3-2" + "pwCanvas2", 600, 300)
    .add("center at 50%", "middle at 50%", getImage("prac-3-2" + "-p"))
    .print("center at 50vw", "middle at 50vh"),

  newTimer("nosquare-3", nosquare).start().wait(),
  getCanvas("prac-3-2" + "pwCanvas2").remove(),
  getText("inst-2-textb").remove(),
  // getVoiceRecorder("prac-3-1" + "_" + s).stop(),

  newText("inst-2b" + "proceed", "Press any key to proceed")
    .css({ "font-size": proceedFontSize })
    .print("center at 50vw", "middle at 40vh"),
  newKey("anykey50b", "").wait(),
  getText("inst-2b" + "proceed").remove(),

  getVar("head").set("inst-2b"),
  getVar("verb_type").set("inst-2b"),
  getVar("itemnum").set("inst-2b"),
  getVar("distractor").set("inst-2b"),
  getVar("distractor_type").set("inst-2b"),
  getVar("head_number").set("inst-2b"),
  getVar("attractor_number").set("inst-2b")
).setOption("hideProgressBar", true);

newTrial(
  "inst-3",
  newText(
    "inst-3-body-1",
    "Before you start the experiment, you will complete a familiarization section. In this section, you will see all the entities and the actions that you will encounter in the experiment. Press any key to see instructions."
  ),
  newText(
    "inst-3-body-2",
    "In this  section, you will be provided an audio recording of the description of the scene, as well as its text version. Look at every scene, read and listen to the correct descriptions carefully." +
      "<p><b>You are expected to become familiar with the specific words and descriptions shown during these practice sessions. Later in the experiment, you will be expected to describe the scenes using the same words. Take as much time as you need.</b>"
  ),
  newText(
    "inst-3-body-3",
    "After you have looked at the scene and have read and listened to the description, press any key to record yourself while reading the description out loud. Your voice will be recorded as you speak. After you finish recording yourself, press any key to stop the recording. Following recording, you will be asked to type the sentence as well and you will be provided feedback for every sentence. Press any key to proceed to the familiarization section."
  ),
  newCanvas("inst-3-page-1", 1500, 300)
    .add(100, 20, newImage("umd_ling.png").size("60%", "auto"))
    .add(0, 180, getText("inst-3-body-1"))
    .cssContainer(pageCss)
    .print(),
  newText("inst-3-p-1", "<p>").print(),
  newButton("inst-3-c-1", "CONTINUE").bold().css(buttonCss).print().wait(),
  getCanvas("inst-3-page-1").remove(),
  getButton("inst-3-c-1").remove(),
  getText("inst-3-p-1").remove(),

  newCanvas("inst-3-page-2", 1500, 300)
    .add(100, 20, newImage("umd_ling.png").size("60%", "auto"))
    .add(0, 150, getText("inst-3-body-2"))
    .cssContainer(pageCss)
    .print(),
  newText("inst-3-p-2", "<p>").print(),
  newButton("inst-3-c-2", "CONTINUE").bold().css(buttonCss).print().wait(),
  getCanvas("inst-3-page-2").remove(),
  getButton("inst-3-c-2").remove(),
  getText("inst-3-p-2").remove(),

  newCanvas("inst-3-page-3", 1500, 300)
    .add(100, 20, newImage("umd_ling.png").size("60%", "auto"))
    .add(0, 150, getText("inst-3-body-3"))
    .cssContainer(pageCss)
    .print(),
  newText("inst-3-p-3", "<p>").print(),
  newButton("inst-3-c-3", "CONTINUE").bold().css(buttonCss).print().wait()
);

newTrial(
  "inst-4",
  newText(
    "inst-4-body",
    "<p>Please move to a quiet environment so that there are no background sounds " +
      "(e.g. music, television, voices) that will be picked up in the audio recordings. " +
      "Please also silence computer notifications or use headphones " +
      "(note that there will be audio during the experiment, so please do not mute your computer)." +
      "<p>When you are ready, please turn off any distractions " +
      "such as music, television, or your cell phone for the duration of the experiment, " +
      "and click below to continue to the familiarization section. Thank you!"
  ),
  newCanvas("inst-4-page", 1500, 300)
    .add(100, 20, newImage("umd_ling.png").size("60%", "auto"))
    .add(0, 130, getText("inst-4-body"))
    .cssContainer(pageCss)
    .print(),
  newText("<p>").print(),
  newButton("CONTINUE").bold().css(buttonCss).print().wait(),
  fullscreen()
);

// INTRODUCTION ==================================

newTrial(
  "break",
  newText(
    "Let's take a short break! Press any key to continue when you are ready."
  )
    .css({ "font-size": headerFontSize })
    .print("center at 50vw", "middle at 40vh"),
  newKey("anykey58", "").wait()
);

// HABITUATION =======================

Template(GetTable("habituation.csv"), (r) =>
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
    newImage("habit_trials", r.h + r.v + ".jpg").print(
      "center at 50vw",
      "middle at 45vh"
    ),
    // Recording
    newText("habit-text-first", "<br>" + r.t + ".")
      .css({ "font-size": "18", "text-align": "center" })
      .print("center at 50vw", "middle at 75vh"),
    newTimer("habaftertext", 700).start().wait(),
    newAudio("hab-audio", "Hab" + r.id + ".mp3").play(),
    getAudio("hab-audio").wait("first"),
    newTimer("habafterendtext", 1000).start().wait(),
    getText("habit-text-first").remove(),
    newText(
      "habit-text-inst",
      "<br>" +
        "Press any key to start recording and then press again to stop recording after you describe the scene."
    )
      .css({ "font-size": "18", "text-align": "center" })
      .print("center at 50vw", "middle at 75vh"),
    // Key
    newTimer("waitabit", 1000).start().wait(),
    newTimer("habit-3s-inst", ProceedTimeOut).start(),
    newKey("anykeyhabit", "")
      .log("last")
      .callback(getTimer("habit-3s-inst").stop()),
    getTimer("habit-3s-inst").wait(),
    getText("habit-text-inst").remove(),
    // Text
    newText("habit-text", "<br>" + r.t + ".")
      .css({ "font-size": bodyFontSize, "text-align": "center" })
      .color("red")
      .bold()
      .print("center at 50vw", "middle at 75vh"),
    newVoiceRecorder("same-" + r.id + "_" + s).record(),
    newTimer("21-3s", ProceedTimeOut).start(),
    newKey("anykey21", "").log("last").callback(getTimer("21-3s").stop()),
    getTimer("21-3s").wait(),
    getVoiceRecorder("same-" + r.id + "_" + s).stop(),
    getText("habit-text").remove(),
    newTimer("habit-answer-timeout", HabitProceedTimeOut).start(),
    newTextInput("answer")
      .log("validate")
      .lines(1)
      .css(underline_blank)
      .print("center at 50vw", "middle at 75vh"),
    newButton("continue", "Continue")
      .settings.css("margin", "40px")
      .print("center at 50vw", "middle at 80vh")
      // .wait(), // test whether they have written something
      .callback(getTimer("habit-answer-timeout").stop()),
    newSelector()
      .add(getButton("continue"))
      .keys("Enter")
      .callback(getTimer("habit-answer-timeout").stop()),
    getTimer("habit-answer-timeout").wait(),
    getImage("habit_trials").remove(),
    getTextInput("answer").remove(),
    getButton("continue").remove(),
    getTextInput("answer")
      // .test.text(  new RegExp(r.t+"\\s*\\w*", 'i')  )
      .test.text(new RegExp(r.t + "\\s*\\w*", "i"))
      .success(
        newText(
          "successP",
          "The answer was '" + r.t + ".'<br>It seems like you got it correct!"
        )
          .settings.bold()
          .settings.color("green")
          .settings.center()
          .css({ "font-size": feedbackFontSize })
          .print("center at 50vw", "middle at 40vh"),
        newTimer("habit-suc-3s", ProceedTimeOut).start(),
        newKey("habit-suc-anykey", "")
          .log("last")
          .callback(getTimer("habit-suc-3s").stop()),
        getTimer("habit-suc-3s").wait(),
        getText("successP").remove()
      )
      .failure(
        newText(
          "failP",
          "The answer was '" +
            r.t +
            ".'<br>It seems like you did not get it correct," +
            "<br>Please pay more attention!"
        )
          .settings.bold()
          .settings.color("red")
          .settings.center()
          .css({ "font-size": feedbackFontSize })
          .print("center at 50vw", "middle at 40vh"),
        newTimer("habit-fail-3s", ProceedTimeOut).start(),
        newKey("habit-fail-anykey", "")
          .log("last")
          .callback(getTimer("habit-fail-3s").stop()),
        getTimer("habit-fail-3s").wait(),
        getText("failP").remove()
      ),
    newTimer(300).start().wait(),
    newText("Press any key to proceed")
      .css({ "font-size": proceedFontSize })
      .print("center at 50vw", "middle at 40vh"),
    newTimer("habit-3s", ProceedTimeOut).start(),
    newKey("habit-anykey", "")
      .log("last")
      .callback(getTimer("habit-3s").stop()),
    getTimer("habit-3s").wait()
  ).setOption("hideProgressBar", true)
);

// PRACTICE =======================

// newTrial(
//   "prac-jump",
//   newText(
//     "jump-body-1",
//     "If you want to practice again, click on the button below<br><br>"
//   )
//     .cssContainer({
//       "font-size": "22px",
//       "text-align": "center",
//     })
//     .center()
//     .print(),
//   newText("<p>").print(),
//   newButton("come back", "PRACTICE AGAIN")
//     .callback(jump("inst-4"), end())
//     .css(buttonCss)
//     .print(),
//   newText(
//     "jump-body-2",
//     "<br><br>When you feel <b style=color:red;>READY</b>, click on the button below to proceed <br><br>"
//   )
//     .cssContainer({
//       "font-size": "22px",
//       "text-align": "center",
//     })
//     .center()
//     .print(),
//   newText("<p>").print(),
//   newButton("wait", "PROCEED TO EXPERIMENT")
//     .center()
//     .print()
//     .css(buttonCss)
//     .wait()
// );



newTrial(
  "prac-intro",
  newText(
    "prac-body1",
    "Now that you learned all the verbs and entities, you will practice! Let me repeat the trial structure again. " +
      "<p>First, you will see a cross in the middle of the screen. " +
      "After the cross, the scenes will appear. "
  ),
  newText(
    "prac-body2",
    "A second later, you will hear a click sound and a red square will appear on one of the scenes."
  ),
  newText(
    "prac-body3",
    "<p><b>The moment you hear the click</b>, you should start describing the scene " +
      "that is marked with a red square by talking out loud. " +
      "<p>Use the word <b>by</b> or <b>near</b> to make it clear which scene you are describing. " +
      "<b>Only mention the item inside the red square.</b>" +
      "<p>You will be expected to provide a description <b>within 3 seconds</b> after you hear the click. " +
      "The correct description will be shown to you when the time is up. " +
      "<p>Press 'Continue' when you are ready for the practice session."
  ),
  newCanvas("prac-page", 1500, 800)
    .add(100, 20, newImage("umd_ling.png").size("60%", "auto"))
    .add(0, 120, getText("prac-body1"))
    .add(0, 220, newImage("pres-3-1.jpg").size("50%", "auto").center())
    .add(0, 380, getText("prac-body2"))
    .add(0, 420, newImage("pres-3-1.jpg").size("50%", "auto").center())
    .add(0, 420, newCanvas("pracsquare", 145, 145).css("border", "solid 5px red"))
    .add(0, 580, getText("prac-body3"))
    .cssContainer(pageCss)
    .print(),
  newText("<p>").print(),
  newButton("CONTINUE").bold().css(buttonCss).print().wait()
);

var pressure = (l) => (i) => {
  return newTrial(
    l,
    // READY?
    newText(l + "-ready-title", "READY?")
      .css({ "font-size": headerFontSize, "text-align": "center" })
      .center()
      .bold()
      .print(),
    newText(l + "-ready-body", "<br><br>PRESS ANY KEY TO PROCEED")
      .css({ "font-size": bodyFontSize, "text-align": "center" })
      .center()
      .print(),
    newKey("anykey21", "").wait(),
    getText(l + "-ready-title").remove(),
    getText(l + "-ready-body").remove(),
    // Present Cross
    newText("cross-3", "+")
      .css({ "font-size": crossFontSize })
      .print("center at 50vw", "middle at 40vh"),
    // Cross Timer
    newTimer("cross-3", crossTime).start().wait(),
    // Remove Cross
    getText("cross-3").remove(),
    // Introduce Elements
    newCanvas(i.id + "-square", 300, 300).css("border", "solid 5px red"),
    // newImage(i.id + "-d", i.id + "-words.jpg"),
    newImage(i.id + "-p", i.id + ".jpg"),
    // newImage(i.id + "-pw", i.id + "-pw.jpg"),
    // newImage(i.id + "pw2", i.id + "-pw.jpg"),

    // Present Distractors
    // newCanvas(i.id + "dCanvas", 600, 300)
    //   .add("center at 50%", "middle at 50%", getImage(i.id + "-d"))
    //   .print("center at 50vw", "middle at 50vh"),
    // // Wait for soa
    // newTimer("soa-3", soa).start().wait(),
    // getCanvas(i.id + "dCanvas").remove(),

    // Present Picture
    newCanvas(i.id + "pCanvas", 600, 300)
      .add("center at 50%", "middle at 50%", getImage(i.id + "-p"))
      .print("center at 50vw", "middle at 50vh"),
    newTimer("explore-3", explore).start().wait(),
    getCanvas(i.id + "pCanvas").remove(),
    // getImage("pw").remove(),
    // Random Selection
    newVar("is_Left_print-3", i.rand > 1)
      .test.is(true)
      .success(
        newCanvas("pwnowCanvasLeft-3", 600, 300)
          .add("center at 50%", "middle at 50%", getImage(i.id + "-p"))
          .add("center at 25%", "middle at 50%", getCanvas(i.id + "-square"))
          .print("center at 50vw", "middle at 50vh")
      ),

    newVar("is_Right_print-3", i.rand < 2)
      .test.is(true)
      .success(
        newCanvas("pwnowCanvasRight-3", 600, 300)
          .add("center at 50%", "middle at 50%", getImage(i.id + "-p"))
          .add("center at 75%", "middle at 50%", getCanvas(i.id + "-square"))
          .print("center at 50vw", "middle at 50vh")
      ),

    newAudio("click_prac", "click.wav").play().wait(),
    // Start Recording
    newMediaRecorder(s+ "_" + i.id , "audio").record(),

    newTimer("square-3", square).start().wait(),
    newVar("is_Left_delete-3", i.rand > 1)
      .test.is(true)
      .success(getCanvas("pwnowCanvasLeft-3").remove()),

    newVar("is_Right_delete-3", i.rand < 2)
      .test.is(true)
      .success(getCanvas("pwnowCanvasRight-3").remove()),

    newCanvas(i.id + "pCanvas2", 600, 300)
      .add("center at 50%", "middle at 50%", getImage(i.id + "-p"))
      .print("center at 50vw", "middle at 50vh"),

    newTimer("nosquare-3", nosquare).start().wait(),
    getCanvas(i.id + "pCanvas2").remove(),
    getVoiceRecorder(s+ "_" + i.id ).stop(),

    newText(
          "practice-answer",
          "The answer was<br>'" +
            i.text +
            "'<br>Did you get it correctly?" +
            "<br>If not, please pay more attention!"
        )
          .settings.bold()
          .settings.center()
          .css({ "font-size": feedbackFontSize })
          .print("center at 50vw", "middle at 40vh"),
        newTimer("practice-answer-3s", ProceedTimeOut).start(),
        newKey("practice-answer-anykey", "")
          .log("last")
          .callback(getTimer("practice-answer-3s").stop()),
        getTimer("practice-answer-3s").wait(),
        getText("practice-answer").remove(),

    newText(l + "proceed", "Press any key to proceed")
      .css({ "font-size": proceedFontSize })
      .print("center at 50vw", "middle at 40vh"),
    newKey("anykey50", "").wait(),
    getText(l + "proceed").remove(),

    getVar("head").set(l),
    getVar("verb_type").set(l),
    getVar("itemnum").set(i.id),
    getVar("distractor").set(l),
    getVar("distractor_type").set(l),
    getVar("head_number").set(l),
    getVar("attractor_number").set(l)
  ).setOption("hideProgressBar", true);
};

AddTable(
  "pres-3",
  "id,rand,text\n" +
    "pres-3-1,1,The women by the strawberry are sunbathing.\n" +
    "pres-3-2,2,The woman by the tomatoes is sunbathing.\n" +
    "pres-3-3,2,The baby by the brooms is crying.\n" +
    "pres-3-4,1,The babies by the apple are crying.\n" +
    "pres-3-5,2,The babies by the castle are hiding.\n" +
    "pres-3-6,1,The babies by the desks are hiding."
);
Template("pres-3", pressure("pres-3"));

// TRIAL =======================

newTrial(
  "exp-start",
  newText("exp-start-title", "Time to start the experiment!")
    .css({ "font-size": headerFontSize})
    .bold(),
  newText(
    "exp-start-body",
    "<p>Before continuing, please double-check " +
      "that you are in a quiet environment with minimal or no background noise." +
      "<p>You can press any key to start the experiment."
  )
    .css({ "font-size": bodyFontSize}),
  newCanvas("start-page", 1500, 300)
    .add(100, 20, newImage("umd_ling.png").size("60%", "auto"))
    .add(0, 130, getText("exp-start-title"))
    .add(0, 160, getText("exp-start-body"))
    .cssContainer(pageCss)
    .print(),
  newText("<p>").print(),
  newButton("CONTINUE").bold().css(buttonCss).print().wait(),
  newTimer(300).start().wait(),
  // The text above
  newTimer(1000).start().wait()
);

//trials
var trial = (l) => (i) => {
  return newTrial(
    l,
    newVar("TrialN", 0).settings.global().set(v => v+1 ),
    // Present Cross
    newText("cross", "+")
      .css({ "font-size": crossFontSize })
      .print("center at 50vw", "middle at 40vh"),
    // Cross Timer
    newTimer("cross", crossTime).start().wait(),
    // Remove Cross
    getText("cross").remove(),

    // Introduce Elements
    newCanvas("square", 300, 300).css("border", "solid 5px red"),
    // newImage("d", i.h + "_" + i.v + "_" + i.s + ".jpg"),
    newImage("p", i.h + "_" + i.vt + "_" + i.n1 + "_" + i.n2 + ".jpg"),
    // newImage(
    //   "pw",
    //   i.h + "_" + i.v + "_" + i.n1 + "_" + i.n2 + "_" + i.s + ".jpg"
    // ),
    // newImage(
    //   "pw2",
    //   i.h + "_" + i.v + "_" + i.n1 + "_" + i.n2 + "_" + i.s + ".jpg"
    // ),

    (numbers = [1, 2]), // possible number of words in beetween
    (rand = numbers[(Math.random() * numbers.length) | 0]), // choose one of them
    // Present Distractors
    // newCanvas("dCanvas", 600, 300)
    //   .add("center at 50%", "middle at 50%", getImage("d"))
    //   .print("center at 50vw", "middle at 50vh"),
    // // Wait for soa
    // newTimer("soa", soa).start().wait(),
    // getCanvas("dCanvas").remove(),

    // Present Picture
    newCanvas("pCanvas", 600, 300)
      .add("center at 50%", "middle at 50%", getImage("p"))
      .print("center at 50vw", "middle at 50vh"),
    newTimer("explore", explore).start().wait(),
    getCanvas("pCanvas").remove(),
    // getImage("pw").remove(),
    // Random Selection
    newVar("is_Left_print", rand > 1)
      .test.is(true)
      .success(
        newCanvas("pnowCanvasLeft", 600, 300)
          .add("center at 50%", "middle at 50%", getImage("p"))
          .add("center at 25%", "middle at 50%", getCanvas("square"))
          .print("center at 50vw", "middle at 50vh")
      ),

    newVar("is_Right_print", rand < 2)
      .test.is(true)
      .success(
        newCanvas("pnowCanvasRight", 600, 300)
          .add("center at 50%", "middle at 50%", getImage("p"))
          .add("center at 75%", "middle at 50%", getCanvas("square"))
          .print("center at 50vw", "middle at 50vh")
      ),

    newAudio("click_prac", "click.wav").play().wait(),
    // Start Recording
    newMediaRecorder(
      s + "_" + i.h + "_" + i.vt + "_" + i.n1 + "_" + i.n2,
      "audio"
    ).record(),

    newTimer("square", square).start().wait(),
    newVar("is_Left_delete", rand > 1)
      .test.is(true)
      .success(getCanvas("pnowCanvasLeft").remove()),

    newVar("is_Right_delete", rand < 2)
      .test.is(true)
      .success(getCanvas("pnowCanvasRight").remove()),

    newCanvas("pCanvas2", 600, 300)
      .add("center at 50%", "middle at 50%", getImage("p"))
      .print("center at 50vw", "middle at 50vh"),

    newTimer("nosquare", nosquare).start().wait(),
    // getCanvas("pCanvas2").remove(),
    // newCanvas("pCanvas", 600, 300)
    //   .add("center at 50%", "middle at 50%", getImage("p"))
    //   .print("center at 50vw", "middle at 50vh"),
    // newTimer("nodist", nodist).start().wait(), //2850
    // Stop Recording
    getMediaRecorder(
      s + "_" + i.h + "_" + i.vt + "_" + i.n1 + "_" + i.n2
    ).stop(),
    getCanvas("pCanvas2").remove(),
    newText("Press any key to proceed")
      .css({ "font-size": proceedFontSize })
      .print("center at 50vw", "middle at 40vh"),
    newKey("").wait(),
    getVar("head").set(i.h),
    getVar("verb_type").set(i.v),
    getVar("itemnum").set(i.id),
    getVar("head_number").set(i.n1),
    getVar("attractor_number").set(i.n2),
    getVar("canvasPosition").set(rand),
    getVar("trialNum").set(getVar("TrialN")),
  ).setOption("hideProgressBar", true);
};

//! populate other heads


Template(GetTable(fname).filter("h", /ballerina/), trial("trial_ballerina"));
Template(GetTable(fname).filter("h", /bboy/), trial("trial_boy"));
Template(GetTable(fname).filter("h", /chef/), trial("trial_chef"));
Template(GetTable(fname).filter("h", /clown/), trial("trial_clown"));
Template(GetTable(fname).filter("h", /cowboy/), trial("trial_cowboy"));
Template(GetTable(fname).filter("h", /dog/), trial("trial_dog"));
Template(GetTable(fname).filter("h", /monkey/), trial("trial_monkey"));
Template(GetTable(fname).filter("h", /oct/), trial("trial_octopus"));
Template(GetTable(fname).filter("h", /penguin/), trial("trial_penguin"));
Template(GetTable(fname).filter("h", /pirate/), trial("trial_pirate"));
Template(GetTable(fname).filter("h", /rabbit/), trial("trial_rabbit"));
Template(GetTable(fname).filter("h", /snail/), trial("trial_snail"));

// EXIT =================================


// DEMO PAGES =====================================================================
newTrial(
  "demo-intro",
  newText(
    "<p><b>Demo of Experiment 2</b></p>" +
      "<p>This is a demo of Experiment 2 in Turk and Phillips, a study of subject-verb agreement in sentence production.</p>" +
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
