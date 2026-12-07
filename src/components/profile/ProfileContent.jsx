import { requireUser } from "@/lib/session";
import ProfileCover from "./ProfileCover";
import ProfileHeader from "./ProfileHeader";
import ProfileDetails from "./ProfileDetails";
import RoleSection from "./RoleSection";

// Reads the signed-in user on the server and shows their profile
export default async function ProfileContent() {
  const user = await requireUser();

  return (
    <>
      <ProfileCover />
      <div className="relative -mt-20 px-4 md:px-8">
        <ProfileHeader user={user} />
      </div>
      <ProfileDetails user={user} />
      <RoleSection role={user.role} />
    </>
  );
}
