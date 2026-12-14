import Image from "next/image";
import { ConfirmSubmit } from "@/components/admin/confirm-submit";
import { Csrf, Heading, Notice, param, type Search } from "@/components/admin/ui";
import { mediaChoices } from "@/lib/admin/content";
import { permits, requireSession } from "@/lib/admin/security";
export default async function Settings({searchParams}: {searchParams:Search}) {
  const {user,csrf}=await requireSession();
  const media=permits(user.role,"content") ? await mediaChoices() : null;
  return <><Heading title="Settings"/><Notice value={param((await searchParams).notice)}/>
    <section className="admin-panel"><h2>Change password</h2><p>Use at least 15 characters. Changing your password signs you out of all sessions.</p>
      <form className="admin-form" action="/api/admin/password" method="post">
        <Csrf token={csrf}/><label>Current password <input type="password" name="current" autoComplete="current-password" required/></label>
        <label>New password <input type="password" name="password" autoComplete="new-password" minLength={15} maxLength={256} required/></label>
        <div><button className="admin-button admin-primary">Change password</button></div>
      </form></section>
    {media && <section className="admin-panel" id="media"><h2>Media library</h2><p>Upload PNG or JPEG images up to 3 MB. Only images attached to published content are public.</p>
      <form className="admin-form" action="/api/admin/upload" method="post" encType="multipart/form-data">
        <Csrf token={csrf}/><label>Image label <input name="label" required maxLength={120}/></label>
        <label>Image file <input name="file" type="file" accept="image/jpeg,image/png" required/></label>
        <div><button className="admin-button admin-primary">Upload image</button></div>
      </form>
      <ul className="mt-4">{media.map(image=><li className="admin-media" key={image.id}>
        <Image unoptimized src={`/api/cms-media/${image.id}`} alt="" width={64} height={48}/><span>{image.label}</span>
        <form action="/api/admin/delete-media" method="post"><Csrf token={csrf}/><input type="hidden" name="id" value={image.id}/>
          <ConfirmSubmit operation="delete">Delete image</ConfirmSubmit></form>
      </li>)}</ul>
    </section>}
  </>;
}
