let display =document.getElementById("display");

function appendvalue(value)
{
    display.value+=value;
     display.scrollLeft = display.scrollWidth;
}

function allclear()
{
    display.value="";
}

function calculate()
{
    try {
        display.value=eval(display.value);
    } catch {
        display.value="Error";
    }
}

function togglesign()
{
    if(display.value=="")
    {
        return;
    }
    if(display.value.startsWith("-"))
    {
        display.value=display.value.slice(1);
    }
    else {
        display.value="-"+display.value;
    }
}