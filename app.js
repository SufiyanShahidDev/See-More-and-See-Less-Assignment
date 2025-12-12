function seeMore (e){
    paragragh.innerText="Lorem, ipsum dolor sit amet consectetur adipisicing elit. Explicabo enim quae facilis! Magni?Lorem ipsum dolor sit amet consectetur. Nobis ipsum tempora at. Quos, minima ab."
    btn.innerText="See Less"

}

function seeLess (e){
    paragragh.innerText="Lorem ipsum dolor sit amet."
    btn.innerText="See More"
}

function seeBtn(){
    if (btn.innerText == "See More"){
        return seeMore(this);

    }else{
        return seeLess(this)
    }
}