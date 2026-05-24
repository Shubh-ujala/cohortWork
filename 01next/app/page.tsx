import Button from "@/components/button";
import Image from "next/image";

export default async function Home() {
  const res = await fetch("https://api.freeapi.app/api/v1/public/randomusers?page=1&limit=10'");
  const data = await res.json();
  console.log(data);
  
  return (
    <div>
      Home page
      <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Asperiores repudiandae quos tempore iure eius explicabo nesciunt fugit? Sit ipsa earum quisquam impedit, vitae, explicabo ad accusantium aliquam, dicta aut repellendus.</p>
      <Button/>
    </div>
  )
}
