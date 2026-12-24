"use client"
import {siteConfig} from "@/config/site"
import { PillNavbar } from "@/components/navigation/pill-navbar"

export default function Block(){
 
 return (<PillNavbar brand={siteConfig.name} brandHref={"#home"} links={[{label:"Home",href:"#home"},{label:"About",href:"#about"},{label:"Projects",href:"#projects"},{label:"Skills",href:"#skills"},{label:"Experience",href:"#experience"},{label:"Showcase",href:"#showcase"}]} ctaLabel={"Let's Connect"} ctaHref={"#contact"} />)
}