import React from 'react';
import PropTypes from 'prop-types';

import VariantTable from '../../../tables/VariantTable/VariantTable';

const VariantBlock = ({
    onChange,
}) => {
    return (
        <div class="content-box" style={{padding:'1rem 10px'}}>
            <div class="table-responsive table-filter">
                <VariantTable
                    page="product" 
                    onChange={onChange}
                />
            </div>
        </div>
    )
}

VariantBlock.propTypes = {

}

export default VariantBlock
