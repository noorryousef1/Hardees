function validate(form){
    if(form.stName.value==""){
alert("حقل اسم الطالب يجب أن لا يكون فارغ")
    }
  
    var AtPos=form.email.value.lastIndex0f('@')
    var dotPos=form.email.value.lastIndex0f('.')
   if(!(AtPos>-1 && dotPos>-1 && AtPos<dotPos && AtPos>0 && dotPos>2 &&(form.stMale.value.length-dotPos)>2) ){
    alert("البريد غير صالح")
    }
        else  if(form.message.value==""){
            alert("حقل الرسالة  يجب أن لا يكون فارغ")
                }
    }