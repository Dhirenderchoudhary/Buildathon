import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { CalendarDays, MapPin } from "lucide-react";
import { format } from "date-fns";
import useAuthStore from '@/store/useAuthStore';
import type { Trip } from "@/types/trip.types";
import InviteButton from "./InviteButton";
import useTripDetailsStore from "@/store/useTripDetails";

export default function TripHeader({name, startDate, endDate, description, members, inviteCode, location, image}: Trip) {
  
  const start = new Date(startDate);
  const end = new Date(endDate);
  const currentUser = useAuthStore(state => state.backendUser);
  const displayMembers = members.slice(0, 3);
  const remainingCount = members.length > 3 ? members.length - 3 : 0;
  
  const backendUser = useAuthStore((state) => state.backendUser);
  
  const selectedTrip = useTripDetailsStore((state) => state.selectedTrip);

  const member = selectedTrip?.members.filter((m) => m.user._id === backendUser?._id)[0];

    const  currentUserId = currentUser?._id;
    const isOwner = members.some(
    (member) => member.user._id === currentUserId && member.role === "owner"
  )

  const fallbackImage = "https://images.unsplash.com/photo-1507525428034-b723cf961d3e";

  return (

    <div className="bg-white/80 backdrop-blur-xl rounded-[2rem] border border-border/50 p-6 flex items-center justify-between shadow-xl shadow-foreground/5 mb-6">
      {/* LEFT SECTION */}
      <div className="flex items-center gap-6">
        {/* Trip Image with Glow */}
        <div className="relative group">
          <div className="absolute inset-0 bg-primary/20 blur-xl rounded-2xl group-hover:bg-primary/30 transition-all" />
          <img
            src={image?.url || fallbackImage}
            alt={name}
            className="relative w-32 h-28 rounded-2xl object-cover shadow-2xl transition-transform group-hover:scale-105"
          />
        </div>

        {/* Trip Info */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <h2 className="text-3xl font-bold font-outfit tracking-tight text-foreground">{name}</h2>
            <Badge variant="secondary" className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-accent/50 text-accent-foreground border-accent/20">
              {member?.role}
            </Badge>
          </div>
          <p className="text-muted-foreground/80 font-medium max-w-md line-clamp-1">{description}</p>
          
          {/* Date + Location */}
          <div className="flex items-center gap-6 text-sm font-semibold text-muted-foreground/60 mt-1">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-primary/10 rounded-lg">
                <CalendarDays size={14} className="text-primary" />
              </div>
              <span className="tracking-tight">
                {format(start, "MMM dd")} – {format(end, "MMM dd, yyyy")}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-secondary/10 rounded-lg">
                <MapPin size={14} className="text-secondary" />
              </div>
              <span className="tracking-tight">{location}</span>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT SECTION */}
      <div className="flex items-center gap-6">
        {/* Avatar Group */}
        <div className="flex -space-x-3 hover:space-x-1 transition-all duration-500">
          {displayMembers.map((member) => (
            <Avatar
              key={member.user._id}
              className="h-11 w-11 border-4 border-white shadow-lg ring-1 ring-black/5"
            >
              <AvatarImage src={member.user.imageUrl} />
              <AvatarFallback className="bg-primary/10 text-primary font-bold">
                {member.user.name?.charAt(0)}
              </AvatarFallback>
            </Avatar>
          ))}

          {remainingCount > 0 && (
            <div className="h-11 w-11 rounded-full bg-muted border-4 border-white shadow-lg flex items-center justify-center text-xs font-bold text-muted-foreground ring-1 ring-black/5">
              +{remainingCount}
            </div>
          )}
        </div>

        {/* Invite Button */}
        {isOwner && (
          <div className="pl-4 border-l border-border/50">
            <InviteButton inviteCode={inviteCode}/>
          </div>
        )}
      </div>
    </div>
  );
}