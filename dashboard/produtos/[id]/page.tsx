'use client';

import { useParams } from 'next/navigation';
import NavBar from '@/app/components/navBar';
import ProdutosForm from '@/app/components/ProdutosForm';

export default function EditarProdutoPage() {
    const params = useParams();

    console.log("Params:", params);

    const id = Number(params?.id);

    console.log("ID convertido:", id);

    return (
        <>
            <NavBar />
            <ProdutosForm produtoId={id} />
        </>
    );
}