import React from 'react';
import PropTypes from 'prop-types';

import OrderItemsTable from '../tables/OrderItemsTable/OrderItemsTable';

const OrderItemsBlock = ({
    page,
    items
}) => {
    return (
        <div class="content-box">
            <div class="table-responsive table-filter">
                <OrderItemsTable 
                    page={page}
                    items={items}
                />
            </div>
        </div>
    )
}

OrderItemsBlock.propTypes = {

}

export default OrderItemsBlock
