"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import toast from "react-hot-toast";

const JoinEventButton = ({ eventId }) => {
  const router = useRouter();

  const { data: session, isPending } = authClient.useSession();

  const [isJoining, setIsJoining] = useState(false);
  const [hasJoined, setHasJoined] = useState(false);
  useEffect(() => {
    const checkJoinedStatus = async () => {
      if (isPending || !session?.user?.email) return;

      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/joined-events?email=${encodeURIComponent(session.user.email)}`,
        );

        const result = await response.json();

        if (response.ok) {
          const alreadyJoined = result.joinedEvents?.some(
            (joined) => String(joined.eventId) === String(eventId),
          );

          setHasJoined(alreadyJoined);
        }
      } catch (error) {
        console.error("Failed to check joined status:", error);
      }
    };

    checkJoinedStatus();
  }, [session, isPending, eventId]);

  const handleJoinEvent = async () => {
    const user = session?.user;

    // User must be signed in to join
    if (!user) {
      toast.error("Please sign in to join this event.");
      router.push("/signin");
      return;
    }

    setIsJoining(true);

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/events/${eventId}/join`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: user.name,
            email: user.email,
            photoURL: user.image || "",
          }),
        },
      );

      const result = await response.json();

      if (response.ok || response.status === 409) {
        setHasJoined(true);
        toast.success("You have successfully joined this event!");
      } else {
        throw new Error(result.message || "Failed to join event.");
      }
    } catch (error) {
      toast.error(error.message || "Something went wrong.");
    } finally {
      setIsJoining(false);
    }
  };

  return (
    <button
      onClick={handleJoinEvent}
      disabled={isPending || isJoining || hasJoined}
      className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 font-semibold text-white shadow-md transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {isPending
        ? "Checking..."
        : isJoining
          ? "Joining..."
          : hasJoined
            ? "Successfully Joined"
            : "Join Event"}
    </button>
  );
};

export default JoinEventButton;
