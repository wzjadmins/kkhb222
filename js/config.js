var BaseUrl =  "http://202.140.141.38:1053";
var ResourceUrl = 'http://202.140.141.38:1999/tthaibei/';

if(window.location.pathname!='/'
    &&window.location.pathname!='/index.html'
    &&window.location.pathname!='/site/login.html'
    &&window.location.pathname!='/site/wxredd.html')
{
    var wwid=window.localStorage.getItem("wwid");
    if(!wwid)
    {
        localStorage.setItem('enter_url',encodeURIComponent(window.location.href))

        //alert('请先登录');
        window.location.href = '/index.html';
    }
}


        