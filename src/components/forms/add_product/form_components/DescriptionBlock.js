import React from 'react'
import PropTypes from 'prop-types';

import TextEditor from '../../../common/TextEditor';

const DescriptionBlock = ({
    descriptionObj,
    setDescriptionObj,
    resetEditor,
    setResetEditor
}) => {
    return (
        <div class="content-box" style={{padding:'1rem 10px', display:'flex', flexDirection:'column', alignItems:'flex-start', justifyContent:'center'}}>
            <TextEditor descriptionObj={descriptionObj} setDescriptionObj={setDescriptionObj} resetEditor={resetEditor} setResetEditor={setResetEditor} />
        </div>
    )
}

DescriptionBlock.propTypes = {

}

export default DescriptionBlock
