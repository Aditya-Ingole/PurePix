import React from "react";
import Loading from "./Loading";

const ImagePreview = (props) => {
  return (
    <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-5xl px-2">
      {/* Original Image */}
      <div className="bg-white w-[100%] shadow-lg rounded-xl overflow-hidden">
        <h3 className="text-lg md:text-xl font-semibold text-center bg-gray-800 text-white p-2">
          Original Image
        </h3>
        {props.uploaded ? (
          <img
            src={props.uploaded}
            alt="Uploaded"
            className="w-full max-h-[400px] object-contain bg-gray-100"
          />
        ) : (
          <div className="flex items-center justify-center h-60 md:h-80 bg-gray-200 text-gray-600 text-sm md:text-base">
            No Image selected
          </div>
        )}
      </div>

      {/* Enhanced Image */}
      <div className="bg-white shadow-lg rounded-xl overflow-hidden">
        <h3 className="text-lg md:text-xl font-semibold text-center bg-blue-800 text-white p-2">
          Enhanced Image
        </h3>

        {props.enhanced && !props.loading && (
          <img
            src={props.enhanced}
            alt="Enhanced"
            className="w-full max-h-[400px] object-contain bg-gray-100"
          />
        )}

        {props.loading ? (
          <div className="h-60 md:h-80 flex items-center justify-center">
            <Loading />
          </div>
        ) : (
          !props.enhanced && (
            <div className="flex items-center justify-center h-60 md:h-80 bg-gray-200 text-gray-600 text-sm md:text-base">
              No Enhanced Image
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default ImagePreview;
