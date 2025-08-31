import { useState } from "react";
import { Plus } from "lucide-react";
import { FaWandMagicSparkles } from "react-icons/fa6";
import { AiOutlineFile, AiOutlineAudio } from "react-icons/ai";
import { useCreatePostAiMutation } from "../../store/api/ai/ai.api";

const DashboardHome = () => {
  const [createPostAi, { isLoading }] = useCreatePostAiMutation();
  const [inputValue, setInputValue] = useState("");
  const [selectedMode, setSelectedMode] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [selectedAudio, setSelectedAudio] = useState<File | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<File | null>(null);

  // New state for AI response
  const [aiResponse, setAiResponse] = useState<string>("");

  const modes = [
    "Roast Mode",
    "Brutal Truth",
    "Pitch Polisher",
    "Petty Mode",
    "Too Real",
    "Drama Queen",
    "Nice Bot",
    "Gentle Feedback",
    "Meme Scanner",
    "Viral Vibes",
  ];

  const handleModeClick = (mode: string) => setSelectedMode(mode);

  const handleNewClick = () => {
    setInputValue("");
    setSelectedFile(null);
    setSelectedAudio(null);
    setSelectedVideo(null);
    setSelectedMode("");
    console.log("Cleared all inputs");
  };

  const handleSubmit = async () => {
    if (!selectedMode) {
      console.warn("No mode selected!");
      return;
    }

    if (
      !inputValue.trim() &&
      !selectedFile &&
      !selectedAudio &&
      !selectedVideo
    ) {
      console.warn("No text, file, audio, or video provided!");
      return;
    }

    // Construct FormData
    const formData = new FormData();
    formData.append("mode", selectedMode);
    if (inputValue.trim()) formData.append("text", inputValue);
    if (selectedFile) formData.append("image", selectedFile);
    if (selectedAudio) formData.append("audio", selectedAudio);
    if (selectedVideo) formData.append("video", selectedVideo);

    // Log FormData entries for debugging
    console.log("=== FormData Entries ===");
    for (const pair of formData.entries()) {
      console.log(pair[0], pair[1]);
    }
    console.log("=======================");

    try {
      // Send via RTK Query mutation
      const responseData = await createPostAi(formData).unwrap();

      // Log submission details
      console.log("=== Submission Data ===");
      console.log("Mode:", selectedMode);
      if (inputValue) console.log("Text:", inputValue);
      if (selectedFile) console.log("File:", selectedFile);
      if (selectedAudio) console.log("Audio:", selectedAudio);
      if (selectedVideo) console.log("Video:", selectedVideo);
      console.log("API Response:", responseData);
      console.log("=======================");
      // Save rewritten text to state
      if (responseData?.data?.rewritten) {
        setAiResponse(responseData.data.rewritten);
      }

      // Clear inputs after successful submission
      handleNewClick();
      console.log("Submission successful!");
    } catch (err) {
      console.error("Error submitting data:", err);
    }
  };
  return (
    <div className="flex justify-center min-h-screen">
      <div className="flex flex-col min-w-xs lg:min-w-3xl max-w-4xl text-white w-full h-screen">
        {/* Chat Area */}
        <div className="flex-1 p-4 space-y-4 overflow-y-auto">
          <div className="text-center text-gray-400 text-sm">Today</div>
          <div className="bg-gray-800 text-white p-4 rounded-lg">
            {aiResponse
              ? aiResponse
              : "AI response will appear here after submission."}
          </div>
        </div>

        {/* Bottom Section */}
        <div className="sticky bottom-0 left-0 w-full bg-[#1c1c1c] z-10">
          {/* Mode Buttons */}
          <div className="flex flex-wrap gap-2 p-5 md:pr-10">
            {modes.map((mode) => (
              <button
                key={mode}
                onClick={() => handleModeClick(mode)}
                className={`${
                  selectedMode === mode
                    ? "bg-teal-700 text-white"
                    : "bg-[#232323] text-white hover:bg-gray-700"
                } border-gray-700 rounded-2xl px-1 md:px-3 py-1 md:py-2 transition-colors cursor-pointer flex items-center space-x-1`}
              >
                {mode === "Pitch Polisher" && (
                  <FaWandMagicSparkles className="w-4 h-4" />
                )}
                <span>{mode}</span>
              </button>
            ))}
          </div>

          {/* Input Area */}
          <div className="p-2 md:p-4 border-gray-700">
            <div className="bg-white rounded-lg border border-teal-500 p-4">
              <textarea
                placeholder="Paste your tweet, caption, or idea here..."
                className="w-full bg-transparent text-black placeholder-gray-400 resize-none border-none outline-none"
                rows={2}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
              />

              {/* File / Audio / Video Upload Buttons */}
              <div className="flex justify-between items-center mt-2">
                <div className="flex space-x-2">
                  <label className="text-gray-400 cursor-pointer flex items-center hover:text-black transition-colors">
                    <AiOutlineFile className="w-5 h-5 mr-1" />
                    <input
                      type="file"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0] || null;
                        setSelectedFile(file);
                        if (file) console.log("File selected:", file);
                      }}
                    />
                    File
                  </label>

                  <label className="text-gray-400 cursor-pointer flex items-center hover:text-black transition-colors">
                    <AiOutlineAudio className="w-5 h-5 mr-1" />
                    <input
                      type="file"
                      accept="audio/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0] || null;
                        setSelectedAudio(file);
                        if (file) console.log("Audio selected:", file);
                      }}
                    />
                    Audio
                  </label>

                  <label className="text-gray-400 cursor-pointer flex items-center hover:text-black transition-colors">
                    <input
                      type="file"
                      accept="video/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0] || null;
                        setSelectedVideo(file);
                        if (file) console.log("Video selected:", file);
                      }}
                    />
                    Video
                  </label>
                </div>

                {/* New / Write Now Buttons */}
                <div className="flex flex-col justify-end items-end space-y-2">
                  <button
                    onClick={handleNewClick}
                    className="bg-[#EFEFEF] cursor-pointer border border-gray-600 text-gray-500 px-3 py-2 rounded-lg flex items-center transition-colors"
                  >
                    <Plus className="w-4 h-4 mr-1" /> New
                  </button>
                  <button
                    onClick={handleSubmit}
                    className="bg-radial-active cursor-pointer hover:bg-teal-700 text-white px-3 py-2 rounded-lg flex items-center transition-colors"
                    disabled={isLoading} // disable button while loading
                  >
                    <span>{isLoading ? "Thinking..." : "Write Now"}</span>
                    <FaWandMagicSparkles className="w-4 h-4 ml-1" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
