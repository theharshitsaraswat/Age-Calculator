btn.onclick=()=>
{
    dob = new Date(udob.value);
    cd = new Date();
    cy = cd.getFullYear();
    cm = cd.getMonth();
    cd = cd.getDate();

    by = dob.getFullYear();
    bm = dob.getMonth();
    bd = dob.getDate();

    year = cy - by;

    if(cm >= bm)
    month = cm-bm;
    else
    {
        year--;
        month = 12+cm-bm;
    }
    if(cd >= bd)
    date = cd-bd;
    else
    {
        month--;
        date = 31+cd-bd;
    }

    if(month<0)
    {
        month=11;
        year--;
    }
    y.innerHTML=year;
    m.innerHTML=month;
    d.innerHTML=date;
    udob.value="";
}