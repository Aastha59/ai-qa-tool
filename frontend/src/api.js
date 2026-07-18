// import axios from "axios";

// // Access the environment variable like this:
// const API_BASE_URL = process.env.REACT_APP_API_URL;
// console.log("API_BASE_URL:", API_BASE_URL);

// // Function to upload the project zip file
// export const uploadProject = async (file) => {
//   const formData = new FormData();
//   formData.append("file", file);

//   const response = await axios.post(`${API_BASE_URL}/upload`, formData, {
//     headers: {
//       "Content-Type": "multipart/form-data",
//     },
//   });
//   return response.data;
// };






import axios from "axios";

// Access the environment variable like this:
const API_BASE_URL = process.env.REACT_APP_API_URL;
console.log("API_BASE_URL:", API_BASE_URL);

// Function to upload the project zip file + doc file
export const uploadProject = async (projectFile, docFile) => {
  const formData = new FormData();
  formData.append("file", projectFile);
  formData.append("doc_file", docFile);

  const response = await axios.post(`${API_BASE_URL}/upload`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
};
