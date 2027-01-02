import { createContext, useContext, useEffect, useState } from "react";
import supabase from "../supabase-client";

const ArchiveContext = createContext(null);

export function ArchiveProvider({ children }) {
  const [sermons, setSermons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [nowPlaying, setNowPlaying] = useState(null);

  async function fetchSermons() {
    setLoading(true);
    setError(null);
    try {
      const { data, error: fetchError } = await supabase
        .from("seedSemons")
        .select(
          `
          id,
          title,
          speaker,
          speakerAvatar:speaker_avatar,
          series,
          date,
          type,
          duration,
          mediaUrl:media_url,
          summary,
          created_at
          `
        )
        .order("date", { ascending: false })
        .order("created_at", { ascending: false });
      if (fetchError) throw fetchError;
      setSermons(data ?? []);
    } catch (err) {
      setError(err.message || "Could not load sermons");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchSermons();
  }, []);

  const addSermon = async (newSermon) => {
    const payload = {
      title: newSermon.title,
      speaker: newSermon.speaker,
      speaker_avatar: newSermon.speakerAvatar,
      series: newSermon.series,
      date: newSermon.date,
      type: newSermon.type,
      duration: newSermon.duration,
      media_url: newSermon.mediaUrl,
      summary: newSermon.summary || null,
    };

    const { data, error: insertError } = await supabase
      .from("seedSemons")
      .insert([payload])
      .select(
        `
        id,
        title,
        speaker,
        speakerAvatar:speaker_avatar,
        series,
        date,
        type,
        duration,
        mediaUrl:media_url,
        summary,
        created_at
        `
      )
      .single();
    if (insertError) {
      throw insertError;
    }
    setSermons((prev) => [data, ...prev]);
    return data;
  };

  const deleteSermon = async (id) => {
    const { error: deleteError } = await supabase
      .from("seedSemons")
      .delete()
      .eq("id", id);
    if (deleteError) {
      throw deleteError;
    }
    setSermons((prev) => prev.filter((item) => item.id !== id));
    if (nowPlaying?.id === id) setNowPlaying(null);
  };

  return (
    <ArchiveContext.Provider
      value={{
        sermons,
        loading,
        error,
        fetchSermons,
        addSermon,
        deleteSermon,
        nowPlaying,
        setNowPlaying,
      }}
    >
      {children}
    </ArchiveContext.Provider>
  );
}

export function useArchive() {
  const ctx = useContext(ArchiveContext);
  if (!ctx) throw new Error("useArchive must be used inside ArchiveProvider");
  return ctx;
}
