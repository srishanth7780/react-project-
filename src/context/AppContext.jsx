import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from "react";
import { v4 as uuidv4 } from "uuid";
import { MOCK_USERS, generateSeeds, jwtUtils, cookieUtils } from "../constants";

export const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [user, setUser]         = useState(null);
  const [items, setItems]       = useState(() => {
    try {
      const stored = localStorage.getItem("bv_items");
      return stored ? JSON.parse(stored) : generateSeeds();
    } catch { return generateSeeds(); }
  });
  const [watchlist, setWatchlist] = useState(() => {
    try {
      const stored = localStorage.getItem("bv_watchlist");
      return stored ? JSON.parse(stored) : [];
    } catch { return []; }
  });
  const [notifications, setNotifications] = useState([]);

  // Sync items → localStorage
  useEffect(() => {
    localStorage.setItem("bv_items", JSON.stringify(items));
  }, [items]);

  // Sync watchlist → localStorage
  useEffect(() => {
    localStorage.setItem("bv_watchlist", JSON.stringify(watchlist));
  }, [watchlist]);

  // Restore session from cookie on mount
  useEffect(() => {
    const token = cookieUtils.get("bv_token");
    if (token && jwtUtils.verify(token)) {
      const payload = jwtUtils.decode(token);
      const found = MOCK_USERS.find(u => u.id === payload.id);
      if (found) setUser({ ...found });
    }
  }, []);

  // Mark expired items as sold
  useEffect(() => {
    const interval = setInterval(() => {
      setItems(prev =>
        prev.map(item =>
          !item.sold && item.endsAt < Date.now()
            ? { ...item, sold: true }
            : item
        )
      );
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const addNotification = useCallback((msg, type = "info") => {
    const id = uuidv4();
    setNotifications(prev => [...prev, { id, msg, type }]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 4000);
  }, []);

  const toggleWatchlist = useCallback((itemId) => {
    setWatchlist(prev => {
      const next = prev.includes(itemId)
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId];
      addNotification(
        next.includes(itemId)
          ? "Added item to your watchlist."
          : "Removed item from your watchlist.",
        "info"
      );
      return next;
    });
  }, [addNotification]);

  const login = useCallback((username, password) => {
    const found = MOCK_USERS.find(u => u.username === username && u.password === password);
    if (!found) return false;
    const token = jwtUtils.encode({ id: found.id, username: found.username, role: found.role });
    cookieUtils.set("bv_token", token);
    setUser({ ...found });
    addNotification(`Welcome back, ${found.username}! 👋`, "success");
    return true;
  }, [addNotification]);

  const logout = useCallback(() => {
    cookieUtils.delete("bv_token");
    setUser(null);
    addNotification("Logged out successfully.", "info");
  }, [addNotification]);

  const addItem = useCallback((itemData) => {
    const newItem = {
      id: uuidv4(),
      ...itemData,
      currentBid: itemData.startPrice,
      bids: [],
      seller: user?.username,
      sold: false,
      endsAt: Date.now() + itemData.duration * 3600000,
    };
    setItems(prev => [newItem, ...prev]);
    addNotification(`"${itemData.title}" listed successfully!`, "success");
  }, [user, addNotification]);

  const placeBid = useCallback((itemId, amount) => {
    if (!user) return false;
    setItems(prev =>
      prev.map(item => {
        if (item.id !== itemId) return item;
        if (amount <= item.currentBid || item.sold) return item;
        const newBid = { bidder: user.username, amount, time: Date.now() };
        return {
          ...item,
          currentBid: amount,
          bids: [...item.bids, newBid],
        };
      })
    );
    addNotification(`Bid of $${amount.toLocaleString()} placed!`, "success");
    return true;
  }, [user, addNotification]);

  const value = useMemo(() => ({
    user, items, notifications, watchlist,
    login, logout, addItem, placeBid, toggleWatchlist, addNotification,
  }), [user, items, notifications, watchlist, login, logout, addItem, placeBid, toggleWatchlist, addNotification]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => useContext(AppContext);
