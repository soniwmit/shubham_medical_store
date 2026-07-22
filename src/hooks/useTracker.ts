import { useEffect, useRef } from "react";

export function useTracker(currentTab?: string) {
  const prevTabRef = useRef<string | undefined>(currentTab);

  useEffect(() => {
    const TRACKING_ENDPOINT = "https://tools.cprajapati.com/tracker/track.php";
    const urlParams = new URLSearchParams(window.location.search);

    let cid = urlParams.get("cid") || localStorage.getItem("wmit_active_cid");
    if (urlParams.get("cid")) {
      const paramCid = urlParams.get("cid");
      if (paramCid) {
        localStorage.setItem("wmit_active_cid", paramCid);
      }
    }

    if (!cid) return;

    let visitorId =
      localStorage.getItem("wmit_visitor_id") ||
      "wmit_" + Math.random().toString(36).substring(2, 15);
    localStorage.setItem("wmit_visitor_id", visitorId);

    let sessionId =
      sessionStorage.getItem("wmit_session_id") ||
      "wmit_" + Math.random().toString(36).substring(2, 15);
    sessionStorage.setItem("wmit_session_id", sessionId);

    const getPageName = (tabName?: string) => {
      if (tabName) {
        return tabName.charAt(0).toUpperCase() + tabName.slice(1);
      }
      const path = window.location.pathname;
      const segment = path.replace(/\/$/, "").split("/").pop();
      return segment ? segment.split("?")[0] : "Home";
    };

    const sendInitPayload = (activeTab?: string) => {
      const payload = {
        cid: cid,
        visitor_id: visitorId,
        session_id: sessionId,
        page_name: getPageName(activeTab || currentTab),
        referrer: document.referrer || "",
        device: window.innerWidth < 768 ? "Mobile" : "Desktop",
        browser: navigator.userAgent,
        action: "init",
      };
      fetch(TRACKING_ENDPOINT, {
        method: "POST",
        mode: "cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }).catch(() => {});
    };

    const sendExitPayload = (activeTab?: string) => {
      const payload = {
        cid: cid,
        session_id: sessionId,
        page_name: getPageName(activeTab || currentTab),
        action: "page_change",
      };
      if (navigator.sendBeacon) {
        const blob = new Blob([JSON.stringify(payload)], {
          type: "application/json",
        });
        navigator.sendBeacon(TRACKING_ENDPOINT, blob);
      } else {
        fetch(TRACKING_ENDPOINT, {
          method: "POST",
          mode: "cors",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
          keepalive: true,
        }).catch(() => {});
      }
    };

    // Check if SPA tab changed
    if (prevTabRef.current !== undefined && prevTabRef.current !== currentTab) {
      sendExitPayload(prevTabRef.current);
      setTimeout(() => sendInitPayload(currentTab), 100);
      prevTabRef.current = currentTab;
    } else {
      sendInitPayload(currentTab);
    }

    const handleLocationChange = () => {
      sendExitPayload(currentTab);
      setTimeout(() => sendInitPayload(currentTab), 100);
    };

    window.addEventListener("popstate", handleLocationChange);
    const handlePageHide = () => sendExitPayload(currentTab);
    window.addEventListener("pagehide", handlePageHide);

    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        sendExitPayload(currentTab);
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      window.removeEventListener("popstate", handleLocationChange);
      window.removeEventListener("pagehide", handlePageHide);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [currentTab]);
}
