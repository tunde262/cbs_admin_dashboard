import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { useParams } from 'react-router-dom';

// Firebase
import { db } from '../../../../config/firebase-config';
import { collection, getDocs, doc} from 'firebase/firestore';

// Redux
import { connect } from 'react-redux';

// Actions
import { incImg, decImg } from '../../../../actions/productActions';

// Icons
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import AddIcon from '@mui/icons-material/Add';

const ImageBlock = ({
    admin,
    detailProduct,
    dimensions,
    setImageModal,
    fileUploadButton,
    incImg, 
    decImg,
}) => {

    const [productImgs, setProductImgs] = useState(null);
    const [gotProductImgs, setGotProductImgs] = useState(false);

    // Get URL params
    const { productID } = useParams();

    // Check if post images are not fetched yet and detailPost exists
    useEffect(() => {
        
        if(detailProduct) {

            // Fetch post images
            getProductImgs()

            // // Don't fetch imgs again after this
            // setGotProductImgs(true);
        }
    }, [productUploading]);

    // Check if product images are not fetched and detailProduct exists
    useEffect(() => {
        
        if(!gotProductImgs && detailProduct) {

           // Fetch post images
            getProductImgs()

            // Don't fetch imgs again after this
            setGotProductImgs(true);
        }
    }, [detailProduct]);

    // Function to get post images
    async function getProductImgs() {

        const docRef = doc(db, 'products', productID)
        const colRef = collection(docRef, "img_gallery")

        console.log('FETCHING IMGS');

        try {
            console.log('GALLERY DATA')

            const galleryData = await getDocs(colRef);
            const galleryList = galleryData.docs.map((doc) => ({...doc.data(), _id: doc.id}));

            console.log(galleryList);

            setProductImgs(galleryList)
            setGotProductImgs(true);

        } catch (err) {

            console.log('ERROR:');
            console.log(err);
        }
    }

    const imgBack = (imgId) => {
        console.log('DEC IMG');
        decImg(imgId, productID);
    }

    const imgForward = (imgId) => {
        console.log('INC IMG');

        incImg(imgId, productID);
    }

    let imageContent;
    let imgInfo = [];

    if(productImgs && productImgs.length > 0) {
        productImgs.map(image => {
            imgInfo.push({
                img_path: image.img_path,
                img_order: image.img_order,
                width: image.img_width,
                height: image.img_height,
                _id: image._id
            })
        })
    }

    if(admin) {
        for (var i = 0; i < urls.length; i++) { 
            if(dimensions && dimensions.length > 0 && dimensions[i] && dimensions[i].width && dimensions[i].height) {
                imgInfo.push({
                    img_path: urls[i],
                    img_order: i,
                    width: dimensions[i].width,
                    height: dimensions[i].height
                })
            } else {
                imgInfo.push({
                    img_path: urls[i],
                    img_order: i,
                    width: 0,
                    height: 0
                })
            }
        }
    }
    
    if(imgInfo) {
        if(imgInfo.length > 0) {
            imgInfo = imgInfo.sort((a, b) => a.img_order - b.img_order);
        }
    
        if(imgInfo && imgInfo.length > 0 ) {
            imageContent = imgInfo.map(image => (
                <div key={image.img_order} className="product-admin-image-container">
                    <img className="product-admin-image-container-img" src={image.img_path} alt="img" />
                    <div className="product-admin-image-container-actions">
                        <div onClick={() => imgBack(image._id)} className="admin-image-icon-container">
                            <ArrowBackIosIcon />
                        </div>
                        <div onClick={() => imgForward(image._id)} className="admin-image-icon-container">
                            <ArrowForwardIosIcon />
                        </div>
                    </div>
                    <div className="admin-image-overlay">
                        <div onClick={() => imgBack(image._id)} className="admin-overlay-icon-container">
                            <ArrowBackIosIcon />
                        </div>
                        <div onClick={() => imgForward(image._id)} className="admin-overlay-icon-container">
                            <ArrowForwardIosIcon />
                        </div>
                    </div>
                </div>
            ))
        }
    }

    return (
        <div className="product-admin-main-container">
            {imageContent}
            <div className="addImage" onClick={fileUploadButton}>
                <AddIcon />
            </div>
            <input
                type="file"
                name="file"
                id="file"
                hidden 
                multiple
            />
        </div>
    )
}


ImageBlock.propTypes = {
    incImg: PropTypes.func.isRequired,
    decImg: PropTypes.func.isRequired,
    product: PropTypes.object.isRequired
}
const mapStateToProps = state => ({
    product: state.product
})

export default connect(mapStateToProps, { incImg, decImg })(ImageBlock);

