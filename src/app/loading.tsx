// import Spinner from "@/components/Spinner";

// export default function Loading() {
//   return (
//     <div className="flex items-center justify-center min-h-screen">
//       <Spinner />
//     </div>
//   );
// }

const Loading = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 gap-4">
      <div className="w-10 h-10 border-4 border-gray-200 border-t-gray-500 rounded-full animate-spin" />
      <p className="text-sm text-gray-400 tracking-wide">Loading...</p>
    </div>
  );
};

export default Loading;
