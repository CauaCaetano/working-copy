_menuCloseDelay=0           // The time delay for menus to remain visible on mouse out
_menuOpenDelay=0            // The time delay before menus open on mouse over
_followSpeed=100                // Follow scrolling speed
_followRate=100                // Follow scrolling Rate
_subOffsetTop=0              // Sub menu top offset
_subOffsetLeft=0            // Sub menu left offset
_scrollAmount=3               // Only needed for Netscape 4.x
_scrollDelay=20               // Only needed for Netcsape 4.x

with(menuStyle1=new mm_style()){
onbgcolor="#FFFFCC";
oncolor="#000000";
offbgcolor="#336699";
offcolor="#FFFFCC";
bordercolor="#A60000";
borderstyle="none";
borderwidth=1;
separatorcolor="#A60000";
separatorsize="0";
padding=4;
fontsize="10.5";
fontstyle="normal";
fontweight="bold";
fontfamily="Verdana";
pagecolor="black";
pagebgcolor="#A60000";
headercolor="#FFFFCC";
headerbgcolor="#A60000";
subimage="";
subimagepadding="0";
//overfilter="Fade(duration=0.2);Alpha(opacity=90);Shadow(color='#777777', Direction=135, Strength=5)";
//outfilter="randomdissolve(duration=0.3)";
}

with(menuStyle2=new mm_style()){
onbgcolor="#FFFFCC";
oncolor="#339999";
offbgcolor="#FFFFCC";
offcolor="#000000";
bordercolor="#A60000";
borderstyle="none";
borderwidth=1;
separatorcolor="#A60000";
separatorsize="0";
padding=4;
fontsize="10.5";
fontstyle="normal";
fontweight="normal";
fontfamily="Verdana";
pagecolor="black";
pagebgcolor="#A60000";
headercolor="#FFFFCC";
headerbgcolor="#A60000";
subimage="";
subimagepadding="0";
//overfilter="Fade(duration=0.2);Alpha(opacity=90);Shadow(color='#777777', Direction=135, Strength=5)";
//outfilter="randomdissolve(duration=0.3)";
}

with(milonic=new menuname("principal")){
style=menuStyle1;
top=258;
left=138 ;
alwaysvisible=1;
orientation="horizontal";
aI("text=The Clinic-;showmenu=L'ordre;");
aI("text=Information for Diabetics-;showmenu=La sage-femme au Québec ?;");
aI("text=Information for Professionnals-;showmenu=Les services sages-femmes ?;");
aI("text=Tools & Forms-;showmenu=La protection du public;");
aI("text=Research-;showmenu=L'accès à la pratique;");
}

with(milonic=new menuname("L'ordre")){
style=menuStyle2;
overflow="scroll";
aI("text=About the diabetes clinic;url=/working-copy/diabetesclinic/en/clinic/the_clinic.htm");
aI("text=How to get to the clinic;url=/working-copy/diabetesclinic/en/clinic/get_to_clinic.htm");
aI("text=Publications;url=/working-copy/diabetesclinic/en/clinic/publications.htm");
}

with(milonic=new menuname("La sage-femme au Québec ?")){
style=menuStyle2;
overflow="scroll";
aI("text=The basics of Diabetes;url=/working-copy/diabetesclinic/en/diab/diab_basics_of.htm");
aI("text=Treatment;url=/working-copy/diabetesclinic/en/diab/diab_treatment_of.htm");
aI("text=Complications;url=/working-copy/diabetesclinic/en/diab/diab_complications.htm");
aI("text=Medication;url=/working-copy/diabetesclinic/en/prof/prof_medication.htm");
aI("text=Diabetic Nutrition;url=/working-copy/diabetesclinic/en/diab/diab_nutrition.htm");
aI("text=All about Insulin Pumps;url=/working-copy/diabetesclinic/en/diab/diab_pumps.htm");
aI("text=Internet resources;url=/working-copy/diabetesclinic/en/diab/diab_internet_resources.htm");
aI("text=FAQ;url=/working-copy/diabetesclinic/en/diab/diab_faq.htm");
}

with(milonic=new menuname("Les services sages-femmes ?")){
style=menuStyle2;
overflow="scroll";
aI("text=The basics of Diabetes;url=/working-copy/diabetesclinic/en/prof/info_prof.htm");
aI("text=Diagnosis;url=/working-copy/diabetesclinic/en/prof/prof_diagnosis.htm");
aI("text=Type 2 Diabetes;url=/working-copy/diabetesclinic/en/prof/prof_type2.htm");
aI("text=Medication;url=/working-copy/diabetesclinic/en/prof/prof_medication.htm");
aI("text=Treatment;url=/working-copy/diabetesclinic/en/prof/prof_treatment.htm");
aI("text=Complications;url=/working-copy/diabetesclinic/en/prof/prof_complications.htm");
aI("text=Diabetic nutrition;url=/working-copy/diabetesclinic/en/diab/diab_nutrition.htm");
aI("text=All about Insulin Pumps;url=/working-copy/diabetesclinic/en/diab/diab_pumps.htm");
aI("text=Recent Abstracts;url=/working-copy/diabetesclinic/en/prof/11abstract/prof_abstract.htm");
aI("text=Presentation;url=/working-copy/diabetesclinic/en/prof/prof_presentations.htm");
aI("text=Publications;url=/working-copy/diabetesclinic/en/clinic/publications.htm");
}

with(milonic=new menuname("La protection du public")){
style=menuStyle2;
overflow="scroll";
aI("text=Tool & Forms;url=/working-copy/diabetesclinic/en/toolsforms.htm");

}

with(milonic=new menuname("L'accès à la pratique")){
style=menuStyle2;
overflow="scroll";
aI("text=Research;url=/working-copy/diabetesclinic/en/prof/research.htm");

}

drawMenus();

