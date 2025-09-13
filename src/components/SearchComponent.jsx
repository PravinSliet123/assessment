import { useState, useEffect, useRef } from "react";
import { FiSettings } from "react-icons/fi";
import { searchData } from "../config/data";
import { PiChatsCircle, PiFiles } from "react-icons/pi";
import { CiSearch, CiUser } from "react-icons/ci";
import { IoIosList } from "react-icons/io";
import Skeleton from "./Skeleton";

export default function SearchComponent() {
  const [query, setQuery] = useState("");
  const [showFiles, setShowFiles] = useState(true);
  const [showPeople, setShowPeople] = useState(true);
  const [showChats, setShowChats] = useState(false);
  const [showLists, setShowLists] = useState(false);
  const [activeTab, setActiveTab] = useState("all");
  const [showFilters, setShowFilters] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const filterRef = useRef(null);
  const containerRef = useRef(null);
  useEffect(() => {
    function handleClickOutside(e) {
      if (filterRef.current && !filterRef.current.contains(e.target)) {
        setShowFilters(false);
      }
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsSearchFocused(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (query.trim() !== "") {
      setIsSearchFocused(true);
    } else {
      setIsSearchFocused(false);
    }
  }, [query]);
  const filteredResults = searchData.filter((item) => {
    const matchesQuery = item.name.toLowerCase().includes(query.toLowerCase());
    if (activeTab === "all") return matchesQuery;
    if (activeTab === "files") return matchesQuery && item.type === "file";
    if (activeTab === "people") return matchesQuery && item.type === "person";
    if (activeTab === "chats") return matchesQuery && item.type === "chat";
    if (activeTab === "lists") return matchesQuery && item.type === "list";
    return matchesQuery;
  });
  const availableTabs = [
    {
      icon: <PiFiles />,
      id: "files",
      label: "Files",
      count: filteredResults?.filter((i) => i.type === "file").length,
      enabled: showFiles,
    },
    {
      icon: <CiUser />,
      id: "people",
      label: "People",
      count: filteredResults.filter((i) => i.type === "person").length,
      enabled: showPeople,
    },
    {
      icon: <PiChatsCircle />,
      id: "chats",
      label: "Chats",
      count: filteredResults.filter((i) => i.type === "chats").length,
      enabled: showChats,
    },
    {
      icon: <IoIosList />,
      id: "lists",
      label: "Lists",
      count: filteredResults.filter((i) => i.type === "lists").length,
      enabled: showLists,
    },
  ].filter((tab) => tab.enabled);

  const highlightText = (text) => {
    if (!query) return text;
    const regex = new RegExp(`(${query})`, "gi");
    return text.split(regex).map((part, i) =>
      regex.test(part) ? (
        <span key={i} className="bg-yellow-200">
          {part}
        </span>
      ) : (
        part
      )
    );
  };

  useEffect(() => {
    if (activeTab !== "all" && !availableTabs.find((t) => t.id === activeTab)) {
      setActiveTab("all");
    }
  }, [showFiles, showPeople, showChats, showLists]);

  return (
    <div
      ref={containerRef}
      className="max-w-[500px] mx-auto mt-10 bg-white rounded-2xl shadow-lg p-4 relative"
    >
      {/* Search bar */}
      <div className="flex items-center justify-between">
        <CiSearch size={30} className="text-gray-600" />
        <input
          //   onFocus={() => setIsSearchFocused(true)}
          type="text"
          placeholder="Searching is easier"
          className="w-full p-2 border-none outline-none font-semibold text-lg tracking-normal rounded-lg focus:outline-none"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button
          onClick={() => setQuery("")}
          className="ml-2 text-gray-500 hover:text-black"
        >
          Clear
        </button>
      </div>

      <div
        className={`${
          isSearchFocused ? "max-h-[600px]" : "max-h-0"
        } transition-all duration-1000 ease-in-out overflow-hidden`}
      >
        <div className="flex items-center justify-between mt-3">
          <div className="flex space-x-4 border-b">
            <button
              onClick={() => setActiveTab("all")}
              className={`flex items-center space-x-1 text-sm ${
                activeTab === "all"
                  ? "font-bold border-b border-[#000] "
                  : "text-gray-500"
              }`}
            >
              <span>All</span>
              <span className="bg-gray-200 rounded-full px-2 text-xs">
                {filteredResults?.length}
              </span>
            </button>

            {availableTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-1 py-2 text-sm ${
                  activeTab === tab.id
                    ? "font-bold  border-b border-[#000] "
                    : "text-gray-500 "
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
                <span className="bg-gray-200 rounded-sm size-4 flex items-center justify-center px-2 text-xs">
                  {tab.count}
                </span>
              </button>
            ))}
          </div>
          <div className="relative" ref={filterRef}>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="p-2 hover:bg-gray-100 rounded-full"
            >
              <FiSettings size={18} />
            </button>

            {showFilters && (
              <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 shadow-lg rounded-lg p-3 space-y-3 z-50">
                <ToggleSwitch
                  label="Files"
                  checked={showFiles}
                  onChange={setShowFiles}
                />
                <ToggleSwitch
                  label="People"
                  checked={showPeople}
                  onChange={setShowPeople}
                />
                <ToggleSwitch
                  label="Chats"
                  checked={showChats}
                  onChange={setShowChats}
                />
                <ToggleSwitch
                  label="Lists"
                  checked={showLists}
                  onChange={setShowLists}
                />
              </div>
            )}
          </div>
        </div>
        <div className="mt-4 space-y-3">
          {filteredResults.length === 0
            ? Array.from({ length: 5 }).map((_, idx) => <Skeleton key={idx} />)
            : filteredResults.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center p-2 hover:bg-gray-50 rounded-lg cursor-pointer"
                >
                  {item.type === "person" ? (
                    <>
                      <img
                        src={item.avatar}
                        alt={item.name}
                        className="w-10 h-10 rounded-full mr-3"
                      />
                      <div>
                        <p className="font-medium">
                          {highlightText(item.name)}
                        </p>
                        <p className="text-sm text-gray-500">{item.status}</p>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="w-10 h-10 flex items-center justify-center bg-gray-200 rounded mr-3">
                        {item.isFolder ? "📁" : "📄"}
                      </div>
                      <div>
                        <p className="font-medium">
                          {highlightText(item.name)}
                        </p>
                        <p className="text-sm text-gray-500">
                          {item.location} • {item.lastEdited}
                          {item.isFolder && ` • ${item.fileCount} Files`}
                        </p>
                      </div>
                    </>
                  )}
                </div>
              ))}
        </div>
      </div>
    </div>
  );
}

function ToggleSwitch({ label, checked, onChange }) {
  return (
    <div className="flex justify-between items-center">
      <span>{label}</span>
      <button
        onClick={() => onChange(!checked)}
        className={`relative w-8 h-4 rounded-full transition-colors ${
          checked ? "bg-black" : "bg-gray-300"
        }`}
      >
        <span
          className={`absolute left-0 top-0 h-4 w-4 bg-white rounded-full shadow transform transition-transform ${
            checked ? "translate-x-5" : "translate-x-0"
          }`}
        />
      </button>
    </div>
  );
}
