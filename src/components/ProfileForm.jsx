import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { profileSchema } from "../schemas/userSchema";

const existingProfile = {
  name: "Manvith",
  bio: "React intern learning the ropes.",
  website: "",
};

function ProfileForm() {
  const [saved, setSaved] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isDirty },
  } = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: existingProfile,
  });

  const onSubmit = async (data) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log("Profile updated:", data);
    setSaved(true);
  };

  return (
    <form className="form" onSubmit={handleSubmit(onSubmit)}>
      <h2>Edit profile</h2>

      <div className="field">
        <label>Name</label>
        <input {...register("name")} />
        {errors.name && <p className="error">{errors.name.message}</p>}
      </div>

      <div className="field">
        <label>Bio</label>
        <textarea {...register("bio")} rows={3} />
        {errors.bio && <p className="error">{errors.bio.message}</p>}
      </div>

      <div className="field">
        <label>Website</label>
        <input {...register("website")} placeholder="https://..." />
        {errors.website && <p className="error">{errors.website.message}</p>}
      </div>

      <button type="submit" disabled={isSubmitting || !isDirty}>
        {isSubmitting ? "Saving..." : "Save changes"}
      </button>

      {saved && <p className="success">Profile updated!</p>}
    </form>
  );
}

export default ProfileForm;