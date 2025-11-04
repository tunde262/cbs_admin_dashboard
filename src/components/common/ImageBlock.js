import React, { Fragment, useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import Spinner from './Spinner';

// Firebase
import { db } from '../../config/firebase-config';
import { collection, getDocs, doc} from 'firebase/firestore';

// Components
import Image_TweetBox from './Image_TweetBox';
import New_ImageBox from './New_ImageBox';

// Icons = material UI
import CloseIcon from '@mui/icons-material/Close';
import New_ImageChat from '../ChatBox/Messages/Message/New_ImageChat';


const ImageBlock = ({ 
    filesToUploadNum,
    detailPost, 
    dimensions,
    removeImg, 
    admin, 
    post: { 
        urls,
        postUploading,
        last_post_added
    }, 
    nav,
    setHasImg,
    setCheckHasImg,
    checkHasImg,
    executeScroll,
    redirect_on_click,
    in_chatBox,
    setImgHeight,
    tweetBox,
    isPreview,
    modal,
    full_page
}) => {

    const [postImgs, setPostImgs] = useState(null);
    const [gotPostImgs, setGotPostImgs] = useState(false);

    // Window Width
    const [windowWidth, setWindowWidth] = useState(window.innerWidth);

    // For purposes of dynamically rendering CSS
    const [has_horizontalImg, set_Has_horizontalImg] = useState(false);

    useEffect(() => {

        // Add an event listener for window resize
        window.addEventListener('resize', () => handleWindowSizeChange());

        // Clean up the event listener on component unmount
        return () => window.removeEventListener('resize', () => handleWindowSizeChange());
    }, []);
    
    // Trigger if post HAS imgs - for font size reasons
    useEffect(() => {
        handleHasImgState();

        if (postImgs && postImgs.length > 1) {
            set_Has_horizontalImg(true);
        }
    }, [postImgs]);

    // Update the window width state on window resize
    const handleWindowSizeChange = () => {
        setWindowWidth(window.innerWidth);
    };

    // Determine window size breakpoints
    const isMobile = windowWidth <= 480;
    const isTablet = windowWidth <= 1000;


    // Function to get post images
    async function getPostImgs() {
        const docRef = doc(db, 'posts', detailPost._id)
        const colRef = collection(docRef, "img_gallery")
        // console.log('FETCHING IMGS')
        try {
            // console.log('GALLERY DATA')
            const galleryData = await getDocs(colRef);
            const galleryList = galleryData.docs.map((doc) => ({...doc.data(), id: doc.id}));
            // console.log(galleryList);
            setPostImgs(galleryList)
            setGotPostImgs(true);
        } catch (err) {
            console.log('ERROR:');
            console.log(err);
        }
    }


    // Check if post images are not fetched yet and detailPost exists
    useEffect(() => {
        
        if(detailPost && last_post_added === detailPost._id) {

            // Fetch post images
            getPostImgs()

            // // Don't fetch imgs again after this
            // setGotPostImgs(true);
        }
    }, [postUploading]);

    // Check if post images are not fetched yet and detailPost exists
    if(!gotPostImgs && detailPost) {

        // Fetch post images
        getPostImgs()

        // Don't fetch imgs again after this
        setGotPostImgs(true);
    }

    // const getPostImgs = async () => {
    //     console.log('FETCHING IMGS')
    //     try {
    //         console.log('GALLERY DATA')
    //         const galleryData = await getDocs(colRef);
    //         const galleryList = galleryData.docs.map((doc) => ({...doc.data(), id: doc.id}));
    //         console.log(galleryList);
    //         setPostImgs(galleryList)
    //         setGotPostImgs(true);
    //     } catch (err) {
    //         console.log('ERROR:');
    //         console.log(err);
    //     }
    // }

    let imgInfo = [];

    if(admin) {
        for (var i = 0; i < urls.length; i++) { 
            if(dimensions && dimensions.length > 0 && dimensions[i] && dimensions[i].width && dimensions[i].height) {
                console.log('********** FILE NAME *********')
                console.log(dimensions[i].fileName)
                console.log(urls[i])
                imgInfo.push({
                    img_name: dimensions[i].fileName,
                    img_path: urls[i],
                    width: dimensions[i].width,
                    height: dimensions[i].height
                })
            } else {
                console.log('********** FILE NAME 2 *********')
                imgInfo.push({
                    img_path: urls[i],
                    width: 0,
                    height: 0
                })
            }
        }
    } else {
        if(postImgs && postImgs.length > 0) {
            postImgs.map(image => {
                imgInfo.push({
                    img_name: image.img_name,
                    img_path: image.img_path,
                    width: image.img_width,
                    height: image.img_height
                })
            })
        } else {
            imgInfo = null;
        }
    }

    // For font size reasons
    const handleHasImgState = () => {
        if(postImgs && postImgs.length > 0 && checkHasImg != null && !checkHasImg) {
            setHasImg(true)
            setCheckHasImg(true);
            // console.log('CHECK HAS IMAGE')
        }
    }

    let imageContent = (<></>);

    if(imgInfo) {
        imageContent = imgInfo.map((img_obj, index) => {

            return (  
                <Fragment>
                    {img_obj.img_name?.includes('mov') || img_obj.img_name?.includes('mp4') ? 
                        <New_ImageChat 
                            index={index}
                            img_obj={img_obj}
                            executeScroll={executeScroll}
                            admin={admin}
                            removeImg={removeImg}
                            set_Has_horizontalImg={set_Has_horizontalImg}
                            setImgHeight={setImgHeight}
                            in_chatBox={in_chatBox}
                        />
                    : 
                        <New_ImageBox
                            index={index}
                            img_obj={img_obj}
                            executeScroll={executeScroll}
                            admin={admin}
                            removeImg={removeImg}
                            isMobile={isMobile}
                            set_Has_horizontalImg={set_Has_horizontalImg}
                            setImgHeight={setImgHeight}
                            in_chatBox={in_chatBox}
                            tweetBox={tweetBox}
                            isPreview={isPreview}
                        />
                    }
                </Fragment>
                
            )
        })
    }

    let spacerContent = (<></>);

    if(postImgs?.length > 1 || urls.length > 0) {
        spacerContent = (
            <div 
                style={{
                    width: `100px`,
                    display: 'inline-block',
                    position: 'relative',
                }}
            ></div>
        );
    }

    const options = {
        caption: {
            showCaption: false // Set to false to hide the caption
        },
        buttons: {
            showAutoplayButton: false, // Set to false to hide the autoplay button
            showFullscreenButton: false, // Set to false to hide the fullscreen button
            showThumbnailsButton: false, // Set to false to hide the thumbnails button
        }
    }

    const optionsNoThumbnail = {
        caption: {
            showCaption: false 
        },
        thumbnails: {
            showThumbnails: false 
        },
        buttons: {
            showAutoplayButton: false, 
            showFullscreenButton: false, 
            showNextButton: false,
            showPrevButton: false,
            showThumbnailsButton: false, 
        }
    }


    // const images = [];

    // if(detailPost && detailPost.img_gallery) {
    //     detailPost.img_gallery.map(imageObj => {
    //         images.push({
    //             src: `https://oubuysell.com/api/users/image/${imageObj.img_name}`,
    //             thumbnail: `https://oubuysell.com/api/users/image/${imageObj.img_name}`,
    //             caption: '',
    //             width: 'auto',
    //             height: 'auto'
    //         })
    //     })
    // }

    return (
        <Fragment>

                <div className={`new_imgContainer ${admin ? 'admin' : ''} ${in_chatBox ? 'in_chatBox' : ''} ${has_horizontalImg ? 'has_horizontalImg' : ''} ${(modal && !full_page) ? 'in_modal' : ''}`}>
                    {imageContent}
                    {spacerContent}
                    <div 
                        onClick={() => (detailPost && redirect_on_click) ? window.location.href = `/post/${detailPost._id}` : null}
                        className={`imageBlock__overlay ${!redirect_on_click ? 'noHighlight' : ''}`}

                    ></div>
                </div>
            
        </Fragment>
    )
}


ImageBlock.propTypes = {
    // Prop type validation for post data
    post: PropTypes.object.isRequired,
    // Prop type validation for navigation
    nav: PropTypes.object.isRequired,
}

// Map these states from Redux store to the component props
const mapStateToProps = state => ({
    post: state.post,
    nav: state.nav
})

// Connect the ImageBlock component to the Redux store and export it
export default connect(mapStateToProps, null)(ImageBlock);

