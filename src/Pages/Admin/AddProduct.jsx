
import React, { useEffect, useState } from 'react'
import DashboardLayout from '../../Components/DashboardLayout'
import './CSS/AddProduct.css'
import axios from 'axios'
import { toast } from 'react-toastify'
import { Button } from 'primereact/button'
import { Dialog } from 'primereact/dialog'
import { DataTable } from 'primereact/datatable'
import { Column } from 'primereact/column'
import { useNavigate } from 'react-router-dom'

const AddProduct = () => {

    const API_URL = import.meta.env.VITE_APi_Url
    


    const [title, setTitle] = useState("")
    const [des, setDes] = useState("")
    const [price, setPrice] = useState("")
    const [image, setImage] = useState(null)

    const [loader, setLoader] = useState(false)
    const [visible, setVisible] = useState(false)

    const [product, setProduct] = useState([])
    const [editMode, setEditMode] = useState(false)
    const [selectedProduct, setSelectedProduct] = useState(null)

    const navigate = useNavigate()

    const token = localStorage.getItem("token")

    useEffect(()=>{
        if(!token){
            navigate('/login')
        }
    })

    // ✅ FETCH PRODUCT
    const fetchProduct = async () => {
        try {
            const res = await axios.get(`${API_URL}/api/get-all`)

            console.log("API RESPONSE:", res.data) // ⭐ DEBUG

            // 🔥 HANDLE ALL CASES
            if (Array.isArray(res.data)) {
                setProduct(res.data)
            } else if (Array.isArray(res.data.product)) {
                setProduct(res.data.product)
            } else if (Array.isArray(res.data.Product)) {
                setProduct(res.data.Product)
            } else if (Array.isArray(res.data.data)) {
                setProduct(res.data.data)
            } else {
                setProduct([])
            }

        } catch (error) {
            console.log("FETCH ERROR:", error)
        }
    }

    useEffect(() => {
        fetchProduct()
    }, [])

    // ✅ IMAGE TEMPLATE
    const imageBodyTemplate = (rowData) => {
        return (
            <img 
                src={rowData.image} 
                alt="product"
                width="50"
                onError={(e) => e.target.src = "https://via.placeholder.com/50"} // fallback
            />
        )
    }

    // ✅ EDIT
    const handleEdit = (rowData) => {
        setEditMode(true)
        setSelectedProduct(rowData)
        setTitle(rowData.title)
        setDes(rowData.des)
        setPrice(rowData.price)
        setVisible(true)
    }

    // ✅ DELETE
    const handleDelete = async (id) => {
        try {
            await axios.delete(`${API_URL}/api/delete/${id}`)
            toast.success("Deleted Successfully")
            fetchProduct()
        } catch (error) {
            toast.error("Delete Failed")
        }
    }

    // ✅ ACTION COLUMN
    const actionTemplate = (rowData) => {
        return (
            <div style={{ display: "flex", gap: "10px" }}>
                <Button 
                    label="Edit" 
                    severity="warning" 
                    onClick={() => handleEdit(rowData)} 
                />
                <Button 
                    label="Delete" 
                    severity="danger" 
                    onClick={() => handleDelete(rowData._id)} 
                />
            </div>
        )
    }

    // ✅ SUBMIT
    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoader(true)

        const formData = new FormData()
        formData.append("title", title)
        formData.append("des", des)
        formData.append("price", price)
        if (image) formData.append("image", image)

        try {
            if (editMode) {
                await axios.put(
                    `${API_URL}/api/update/${selectedProduct._id}`,
                    formData
                )
                toast.success("Product Updated")
            } else {
                await axios.post(
                    "${API_URL}/api/add",
                    formData
                )
                toast.success("Product Added")
            }

            fetchProduct()
            setVisible(false)

            // reset
            setTitle("")
            setDes("")
            setPrice("")
            setImage(null)
            setEditMode(false)

        } catch (error) {
            console.log(error)
            toast.error("Something went wrong")
        } finally {
            setLoader(false)
        }
    }

    return (
        <>
            <DashboardLayout>

                <div className='btn-text'>
                    <h2>Product Management</h2>
                    <Button 
                        label="Add Product" 
                        onClick={() => {
                            setEditMode(false) 
                            setVisible(true)
                        }} 
                    />
                </div>

                <DataTable value={product} tableStyle={{ minWidth: '60rem' }}>
                    {/* <Column field="title" header="Title" />
                    <Column field="des" header="Description" />
                    <Column field="price" header="Price" />
                    <Column header="Image" body={imageBodyTemplate} />
                    <Column header="Action" body={actionTemplate} /> */}

                    <Column field="title" header="Title" style={{ textAlign: "left" }} />
                    <Column field="des" header="Description" style={{ textAlign: "left" }} />
                    <Column field="price" header="Price" style={{ textAlign: "center" }} />
                    <Column header="Image" body={imageBodyTemplate} style={{ textAlign: "center" }} />
                    <Column header="Action" body={actionTemplate} style={{ textAlign: "center" }} />
                </DataTable>

            </DashboardLayout>

            {/* DIALOG */}
            <Dialog 
                header={editMode ? "Edit Product" : "Add Product"}
                visible={visible} 
                style={{ width: '40vw' }} 
                onHide={() => setVisible(false)}
            >
                <form onSubmit={handleSubmit} className="form">

                    <input
                        type="text"
                        placeholder="Title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />

                    <input
                        type="text"
                        placeholder="Description"
                        value={des}
                        onChange={(e) => setDes(e.target.value)}
                        required
                    />

                    <input
                        type="file"
                        onChange={(e) => setImage(e.target.files[0])}
                    />

                    <input
                        type="number"
                        placeholder="Price"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        required
                    />

                    <button type="submit">
                        {loader
                            ? (editMode ? "Updating..." : "Adding...")
                            : (editMode ? "Update Product" : "Add Product")}
                    </button>

                </form>
            </Dialog>
        </>
    )
}

export default AddProduct