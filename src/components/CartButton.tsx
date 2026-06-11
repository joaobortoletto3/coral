'use client';
import Link from 'next/link';
import { ShoppingCart } from 'lucide-react';
import { useEffect, useState } from 'react';
export default function CartButton(){const [count,setCount]=useState(0);useEffect(()=>{const f=()=>setCount(JSON.parse(localStorage.getItem('cart')||'[]').reduce((a:any,i:any)=>a+i.qty,0));f();addEventListener('storage',f);addEventListener('cart',f as any);return()=>{removeEventListener('storage',f);removeEventListener('cart',f as any)}},[]);return <Link className="btn cyan cart-float" href="/carrinho"><ShoppingCart size={18}/> Carrinho ({count})</Link>}
