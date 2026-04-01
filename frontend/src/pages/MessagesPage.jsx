import React from 'react';
import { FiMessageSquare, FiClock } from 'react-icons/fi';

const MessagesPage = () => {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="card flex flex-col items-center justify-center py-20 text-center">
        <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mb-5">
          <FiMessageSquare className="text-blue-400" size={40} />
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Messaging Coming Soon</h2>
        <p className="text-gray-500 max-w-sm mb-6">
          Real-time messaging between alumni and students will be powered by WebSocket (Socket.io).
          This feature is coming in Phase 4.
        </p>
        <div className="flex items-center gap-2 px-5 py-3 bg-orange-50 text-orange-600 rounded-xl text-sm font-medium">
          <FiClock size={16} />
          WebSocket integration planned
        </div>

        {/* Placeholder chat UI */}
        <div className="w-full mt-8 border border-dashed border-gray-200 rounded-2xl p-6 bg-gray-50">
          <p className="text-xs text-gray-400 mb-4 font-medium uppercase tracking-wider">Preview — Not functional</p>
          <div className="space-y-3">
            {['Alumni 1', 'Alumni 2', 'Alumni 3'].map((name, i) => (
              <div key={i} className="flex items-center gap-3 p-3 bg-white rounded-xl border border-gray-100">
                <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-sm flex-shrink-0">
                  {name[0]}
                </div>
                <div className="flex-1 text-left">
                  <p className="text-sm font-medium text-gray-700">{name}</p>
                  <p className="text-xs text-gray-400">Message preview will appear here...</p>
                </div>
                <span className="text-xs text-gray-300">Soon</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessagesPage;