import React from 'react'

function Blok2() {
  return (
    <div style={{backgroundColor:"white", width:"700px", height:"400px"}}>
        <div style={{width:"700px", height:"50px"}}>
            <h3 style={{display:"flex",justifyContent:"center",color:"black"}}> Popular Recipes</h3>
        </div>
        <div style={{display:"flex",justifyContent:"space-between"}}>
            <div style={{width:"33%",height:"400px" }}>
                <img style={{width:"200px",height:"200px" }} src="https://us.123rf.com/450wm/kravtzov/kravtzov2006/kravtzov200600033/148906707-p%C3%A2tes-spaghetti-bolognaise-dans-un-bol-gris-sur-fond-de-b%C3%A9ton-la-sauce-bolognaise-est-un-plat.jpg?ver=6"/>
                <h4 style={{display:"flex",justifyContent:"center",color:"black"}}> Pasta</h4>
                <p style={{display:"flex",justifyContent:"center",color:"gray"}}>Classic Italan dish</p>
            </div>
            <div style={{width:"33%",height:"400px" }}>
                <img style={{width:"200px",height:"200px" }} src="https://previews.123rf.com/images/kesu87/kesu871907/kesu87190700311/127435758-tasty-burgers-on-wooden-table.jpg"/>
                <h4 style={{display:"flex",justifyContent:"center",color:"black"}}> Burger</h4>
                <p style={{display:"flex",justifyContent:"center",color:"gray"}}>Juicy and flavorful</p>
            </div>
            <div style={{width:"33%",height:"400px" }}>
                <img style={{width:"200px",height:"200px" }} src="https://livingsweetmoments.com/wp-content/uploads/candied-pecan-pear-salad-with-pomegranates-recipe-4.jpg"/>
                <h4 style={{display:"flex",justifyContent:"center",color:"black"}}> Salad</h4>
                <p style={{display:"flex",justifyContent:"center",color:"gray"}}> Healthy and fresh</p>
            </div>
        </div>
    </div>
  )
}

export default Blok2
