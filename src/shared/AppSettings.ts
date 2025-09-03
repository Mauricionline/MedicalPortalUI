export const AppSettings = {
    appName: import.meta.env.VITE_REACT_APP_APPNAME,

    // Cloudinary configuration
    cloudName: import.meta.env.VITE_REACT_APP_CLOUDINARY_CLOUDNAME as string,
    uploadPreset: import.meta.env.VITE_REACT_APP_CLOUDINARY_UPLOAD_PRESET as string,
    cloudinaryApiKey: import.meta.env.VITE_REACT_APP_CLOUDINARY_API_KEY as string,
    folderImages: import.meta.env.VITE_REACT_APP_CLOUDINARY_IMAGES_FOLDER as string
}