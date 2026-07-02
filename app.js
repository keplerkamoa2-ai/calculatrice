const info = document.quierySelctor('info')

const allbtns = document.quierySelctorAll('input[type="button"]')

function val(resultat){
     form.fenetre.value += resultat
}

function calcule(){
     if(form.fenetre.value == ""){
          info.innerText = 'veuillez écrire un chiffre';
          allbtns.forEach(btn => {
               btn.addEventListener("click", function(){
                    info.innerText = ""
               })
          })
     }else{
          form.fenetre.value = eval(form.fenetre.value)
     }
}
function suppr(){
     form.fenetre.value = ""
}
