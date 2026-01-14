import React from "react";

import tube from "../assets/tube.svg";
import dot from "../assets/dot.svg";
import plus from "../assets/plus.svg";
import bell from "../assets/bell.svg";
import search from "../assets/search.svg";
import mic from "../assets/mic.svg";
import thumbsUp from "../assets/thumbsUp.svg";
import thumbsDown from "../assets/thumbsDown.svg";
import share from "../assets/share.svg";
import h from "../assets/h.jpg";

export default function App() {
  return (
    <div className="app">
      {/* HEADER */}
      <header className="header">
        <div className="header-left">
          <div className="menu">☰</div>
          <div className="logo">
            <img src={tube} alt="YouTube" className="logo-icon" />
            <span className="logo-text"></span>
            <span className="country-code"></span>
          </div>
        </div>

        <div className="header-center">
          <div className="search-box">
            <input type="text" placeholder="Search" />
            <button className="search-btn">
              <img src={search} alt="Search" />
            </button>
          </div>
          <button className="mic-btn">
            <img src={mic} alt="Voice Search" />
          </button>
        </div>

        <div className="header-right">
          <button className="icon-btn">
            <img src={plus} alt="Create" />
          </button>
          <button className="icon-btn">
            <img src={bell} alt="Notifications" />
          </button>
          <div className="user-avatar">A</div>
        </div>
      </header>

      {/* MAIN */}
      <main className="container">
        {/* VIDEO SECTION */}
        <section className="video-section">
          <div className="video-player">
            <img
              src="https://4kwallpapers.com/images/walls/thumbs_3t/16710.jpg"
              alt="Video"
            />
          </div>

          <h1 className="video-title">
            ZORO v.s LUCCI | Sanji’s Trash Talk Powers Up Zoro To Defeat Lucci
          </h1>

          <div className="flex items-center justify-between mt-2 flex-wrap gap-2">
            {/* Left side: Avatar, Channel Info, Subscribe/Join */}
            <div className="flex items-center gap-8">
              <img
                src={h}
                alt="Avatar"
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <p className="font-semibold">Akihiro</p>
                <p className="text-sm text-neutral-40">40Qa subscribers</p>
              </div>
              <div className="flex items-center gap-2 ml-4">
                <button className="bg-red-600 text-white px-40 py-2 rounded-full font-semibold hover:bg-red-700 transition">
                  Subscribe
                </button>
                <button className="border border-neutral-600 text-white px-4 py-2 rounded-full font-semibold hover:bg-neutral-800 transition">
                  Join
                </button>
              </div>
            </div>

            <div className="interaction-btns">
              <div className="like-dislike">
                <button>
                  <img src={thumbsUp} alt="Like" />
                  <span>40M</span>
                </button>
                <button>
                  <img src={thumbsDown} alt="Dislike" />
                </button>
              </div>

              <button className="action-btn">
                <img src={share} alt="Share" />
                <span>Share</span>
              </button>

              <button className="action-btn">
                <img src={dot} alt="Download" />
                <span>Download</span>
              </button>

              <button className="action-btn">
                <img src={plus} alt="Save" />
                <span>Save</span>
              </button>

              <button className="action-btn">
                <img src={dot} alt="More" />
              </button>
            </div>
          </div>
        </section>

        {/* RECOMMENDATIONS */}
        <aside className="recommendations">
          {[1, 2, 3, 4, 5].map((item) => (
            <div key={item} className="video-card">
              <img
                src={`https://picsum.photos/seed/${item + 10}/168/94`}
                alt="thumb"
              />
              <div className="card-info">
                <h3 className="card-title">
                  8K HDR Best Mix 2026 Dolby Vision
                </h3>
                <p className="card-meta">Eugene Belsky HDR</p>
                <p className="card-meta">1.5M views • 3 years ago</p>
              </div>
            </div>
          ))}
        </aside>
      </main>

      {/* STYLES */}
      <style>{`
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
          font-family: Roboto, Arial, sans-serif;
        }

        body {
          background: #0f0f0f;
          color: white;
        }

        /* HEADER */
        .header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          height: 56px;
          padding: 0 16px;
          background: #0f0f0f;
          position: sticky;
          top: 0;
          z-index: 100;
        }

        .header-left,
        .header-center,
        .header-right {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 6px;
          font-weight: bold;
          font-size: 5px;
        }

        .logo-icon {
          width: 100px;
          height: 100px;
          filter: invert(-100);
        }

        .country-code {
          font-size: 150px;
          color: #aaa;
        }

        /* SEARCH */
        .search-box {
          display: flex;
          flex: 1;
          border: 1px solid #333;
          border-radius: 40px;
          overflow: hidden;
          background: #121212;
        }

        .search-box input {
          flex: 1;
          background: transparent;
          border: none;
          color: white;
          padding: 10px 16px;
          outline: none;
        }

        .search-btn,
        .mic-btn,
        .icon-btn {
          background: #181818;
          border: none;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }

        /* ICONS ONLY */
        .icon-btn img,
        .search-btn img,
        .mic-btn img,
        .action-btn img,
        .like-dislike img {
          width: 18px;
          height: 18px;
          filter: invert(50);
        }

        /* LAYOUT */
        .container {
          display: grid;
          grid-template-columns: 1fr 400px;
          gap: 24px;
          padding: 24px;
          max-width: 1700px;
          margin: auto;
        }

        /* VIDEO */
        .video-player img {
          width: 100%;
          border-radius: 12px;
          filter: none;
        }

        .video-title {
          font-size: 20px;
          font-weight: bold;
          margin-top: 12px;
        }

        .video-metadata {
          display: flex;
          justify-content: space-between;
          margin-top: 12px;
          align-items: center;
        }

        .interaction-btns {
          display: flex;
          gap: 8px;
          align-items: center;
        }

        .like-dislike {
          display: flex;
          background: #272727;
          border-radius: 18px;
          overflow: hidden;
        }

        .like-dislike button {
          background: none;
          border: none;
          color: white;
          padding: px 14px;
          display: flex;
          align-items: center;
          gap: 6px;
          cursor: pointer;
        }

        .action-btn {
          background: #272727;
          border: none;
          color: white;
          padding: 8px 14px;
          border-radius: 18px;
          display: flex;
          align-items: center;
          gap: 6px;
          cursor: pointer;
        }

        /* RECOMMENDATIONS */
        .video-card {
          display: flex;
          gap: 8px;
          margin-bottom: 12px;
          cursor: pointer;
        }

        .video-card img {
          width: 168px;
          height: 94px;
          border-radius: 8px;
          object-fit: cover;
          filter: none;
        }

        .card-title {
          font-size: 14px;
          margin-bottom: 4px;
        }

        .card-meta {
          font-size: 12px;
          color: #aaa;
        }

        @media (max-width: 1000px) {
          .container {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
