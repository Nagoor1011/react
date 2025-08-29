import {rest}from 'msw';

export const handlers = [
   rest.post('http://localhost:5000/auth/login',(res:any,ctx:any)=>{
        return res(
            ctx.status(200),
            ctx.json({token:'123test',user:{}})
        );
    }),

    rest.post('http://localhost:5000/auth/register',(res:any,ctx:any)=>{
        return res(
            ctx.status(200),
            ctx.json({message:"Test register"})
        )
    })
]