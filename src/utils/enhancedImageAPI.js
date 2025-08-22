import axios from "axios";

const API_KEY = "wxvgauq9ydjpn6zcf";
const BASE_URL = "https://techhk.aoscdn.com/";

export const enhancedImageAPI = async (file) => {
  try {
    const taskId = await uploadImage(file);
    console.log("img uploaded succesfully", taskId);

    const enhancedImageData = await PollForEnhancedImage(taskId);
    console.log("Enhanced Data:", enhancedImageData);

    return enhancedImageData;
  } catch (error) {
    console.log("Error enhancing image:", error.message);
  }
};

const uploadImage = async (file) => {
  //code upload image
  const formData = new FormData();

  formData.append("image_file", file);

  const { data } = await axios.post(
    `${BASE_URL}/api/tasks/visual/scale`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
        "X-API-KEY": API_KEY,
      },
    }
  );

  if (!data?.data?.task_id) {
    throw new Error("Failed to upload image!");
  }

  return data.data.task_id;

  // "/api/tasks/visual/scale"    --post
  //   task_id : "ab579ea3-93e1-4189-adc2-48c06a737404
};

const PollForEnhancedImage = async (taskId, retries = 0) => {
  const result = await fetchEnhancedImage(taskId);

  if (result.state === 4) {
    console.log("processing...");

    if (retries >= 20) {
      throw new Error("Max retries reached..plz try later");
    }
    await new Promise((resolve) => setTimeout(resolve, 2000));
    return PollForEnhancedImage(taskId, retries + 1);
  }

  console.log("Enhanced Image url", result);
  return result;
};

const fetchEnhancedImage = async (taskId) => {
  //fetch enhaced image

  const { data } = await axios.get(
    `${BASE_URL}/api/tasks/visual/scale/${taskId}`,
    {
      headers: {
        "X-API-KEY": API_KEY,
      },
    }
  );
  // /api/tasks/visual/scale/${taskId}    --get

  if (!data?.data) {
    throw new Error("Failed to fetch enhanced Image!");
  }

  return data.data;
};
