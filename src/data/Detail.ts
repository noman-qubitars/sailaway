import { FaRegHeart } from "react-icons/fa";
import { IoShareSocialOutline } from "react-icons/io5";
import { IconType } from "react-icons";

export interface DetailItem {
  id: number;
  arrays: {
    icon: IconType;
    label: string;
  }[];
  arrayi: {
    img: string;
  }[];
  reservation: string;
  date: string;
  from: string;
  to: string;
  btn: string;
  or: string;
  btnb: string;
  desp: string;
  img: string;
  list: string;
  iconh: IconType;
  wishlist: string;
}

export const DetailData: DetailItem[] = [
  {
    id: 1,
    arrays: [
      {
        icon: FaRegHeart,
        label: "Save",
      },
      {
        icon: IoShareSocialOutline,
        label: "Share",
      },
    ],
    arrayi: [
      {
        img: "/images/Detail/img.svg",
      },
      {
        img: "/images/Detail/img-one.svg",
      },
      {
        img: "/images/Detail/img-two.svg",
      },
      {
        img: "/images/Detail/img-three.svg",
      },
      {
        img: "/images/Detail/img-four.svg",
      },
      {
        img: "/images/Detail/img-five.svg",
      },
      {
        img: "/images/Detail/img-six.svg",
      },
      {
        img: "/images/Detail/img-seven.svg",
      },
      {
        img: "/images/Detail/img-eight.svg",
      },
    ],
    reservation: "Reservation",
    date: "Check  dates available",
    from: "From",
    to: "To",
    btn: "Request Quotation",
    or: "OR",
    btnb: "Book Now",
    desp: "You will only be charged if the request is accepted",
    img: "/images/Explore/detail.svg",
    list: "See the price list",
    iconh: FaRegHeart,
    wishlist: "Add to Wishlist",
  },
];
