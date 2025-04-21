export interface InfoItem {
  id: number;
  label: string;
  img: string;
  href: string;
}

export const InfoData: InfoItem[] = [
  { id: 1, img: "/images/pdf.png", label: "Project Scope", href: "/images/scope.pdf" },
  { id: 2, img: "/images/figjam.png", label: "User Flows", href: "https://www.figma.com/board/wUm1RNP2THDNBHEzDhSFmp/SailAway-Chartars?node-id=0-1&p=f&t=9lixDdY60pk5112r-0" },
  { id: 3, img: "/images/figma.png", label: "Designs", href: "https://www.figma.com/design/jCUCzBzxqy8J3CSegPQtbZ/SailAway-Charters?node-id=1-3&p=f&t=UVOdVOsgaEbTVz9u-0" },
  { id: 4, img: "/images/contact.png", label: "Contact Us", href: "#" },
  { id: 5, img: "/images/website.png", label: "Website", href: "https://sailaway-gamma.vercel.app/" },
];
