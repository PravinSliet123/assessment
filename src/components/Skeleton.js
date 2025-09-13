import React from "react";

function Skeleton() {
  return (
    <div class=" w-full rounded-md bg-gray-100 p-2 ">
      <div class="flex animate-pulse space-x-4">
        <div class="size-10 rounded-md  bg-gray-300"></div>
        <div class="flex-1 space-y-1 py-1">
          <div class="h-3 rounded-sm w-[30%] bg-gray-300"></div>
          <div class="h-1 rounded-sm w-[20%] bg-gray-300"></div>
        </div>
      </div>
    </div>
  );
}

export default Skeleton;
