import React, { useEffect, useState } from "react";
import api from "../../../api/axiosWithRefresh";
import { toast } from "react-toastify";
import { isLoggedIn } from "../../../utils/auth";
import Login from "../../logins/Login";
import { useNavigate } from "react-router-dom";

const StatusIndicator = ({ status }) => {
  const isReady = status === "Ready";
  const bgColor = isReady ? "bg-green-500" : "bg-orange-500";
  return (
    <div className="absolute top-3 right-3 flex items-center space-x-2 bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold">
      <span className={`w-2 h-2 rounded-full ${bgColor}`}></span>
      <span>{status}</span>
    </div>
  );
};

const MyTabs = () => {
  const [characters, setCharacters] = useState([]);
  const [selectedCharacterId, setSelectedCharacterId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showLogin, setShowLogin] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTrainings = async () => {
      if (!isLoggedIn()) {
        setLoading(false);
        setShowLogin(true);
        return;
      }

      try {
        const res = await api.get("/api/trainings/");
        const mapped = (res.data || []).map((m) => ({
          id: m.training_id,
          image: m.image_url,
          name: m.trigger_word || "Unnamed Model",
          createdDate: new Date(m.created_at).toLocaleDateString(),
          status: m.status === "succeeded" ? "Ready" : m.status,
          versionId: m.version_id,
        }));
        setCharacters(mapped);
      } catch (err) {
        console.error("Failed to fetch models:", err);
        toast.error("Failed to load models");
      } finally {
        setLoading(false);
      }
    };

    fetchTrainings();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full text-gray-400">
        Loading models...
      </div>
    );
  }

  if (showLogin) {
    return (
      <div className="fixed inset-0 z-[101] flex items-center justify-center bg-black/70 backdrop-blur-sm">
        <div className="bg-[#000000db] rounded-xl p-8 max-w-md w-full mx-4 border border-[#FF2F92]/30 relative">
          <Login onClose={() => setShowLogin(false)} />
        </div>
      </div>
    );
  }

  if (characters.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-gray-400">
        No trained models found.
      </div>
    );
  }

  return (
    <div className="bg-[#282828] text-white p-6 sm:p-8 font-sans w-full min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="pb-4 mb-8 border-b border-gray-700">
          <h3 className="text-lg font-bold text-pink-500">My AI Characters</h3>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {characters.map((character) => {
            const isSelected = character.id === selectedCharacterId;

            return (
              <div
                key={character.id}
                className={`
                  bg-[#333333] rounded-lg overflow-hidden transition-all duration-300
                  border-2 ${
                    isSelected
                      ? "border-pink-500 shadow-lg shadow-pink-500/20"
                      : "border-transparent"
                  }
                `}
              >
                <div className="relative">
                  <img
                    src={character.image}
                    alt={character.name}
                    className="w-full aspect-[3/4] object-cover"
                  />
                  <StatusIndicator status={character.status} />
                </div>

                <div className="p-4">
                  <h3 className="text-lg font-bold text-white truncate">
                    {character.name}
                  </h3>
                  <p className="text-xs text-gray-400 mt-1">
                    Created on {character.createdDate}
                  </p>

                  <button
                    onClick={() => {
                      if (isSelected) {
                        // Unselect if clicked again
                        setSelectedCharacterId(null);
                      } else {
                        // Select and navigate
                        setSelectedCharacterId(character.id);
                        navigate("/create", {
                          state: {
                            trigger_word: character.name,
                            version_id: character.versionId,
                            image_url: character.image,
                            training_id: character.id,
                          },
                        });
                      }
                    }}
                    disabled={character.status !== "Ready"}
                    className={`
                      w-full mt-4 font-semibold py-2 px-4 rounded-md transition-all duration-200
                      ${
                        isSelected
                          ? "bg-primary text-gray-300"
                          : character.status !== "Ready"
                          ? "bg-gray-600 text-gray-400 cursor-not-allowed"
                          : "bg-black hover:bg-pink-700 text-white"
                      }
                    `}
                  >
                    {isSelected
                      ? "Selected"
                      : character.status !== "Ready"
                      ? "Training..."
                      : "Select"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default MyTabs;
