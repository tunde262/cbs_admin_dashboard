import React from 'react';
import PropTypes from 'prop-types';

// Redux
import { connect } from 'react-redux';

// Components
import MenuTable from '../../../tables/MenuTable/MenuTable';

// Icons
import AddIcon from '@mui/icons-material/Add';

const MenuBlock = ({
    menu,
    setModal,
    page,
    setDeleteMenuItemID,
    setDeleteMenuItemModal
}) => {
    return (
        <div class="content-box">
            <div class="table-responsive table-filter menuTable">
                <MenuTable 
                    setModal={setModal} 
                    page={page} 
                    menu={menu} 
                    setDeleteMenuItemID={setDeleteMenuItemID}
                    setDeleteMenuItemModal={setDeleteMenuItemModal}
                />
                {/* <button onClick={() => setModal()} style={{width:'100%', background:'#0098d3', margin:'0', borderRadius:'0', borderColor:'#0098d3', height:'100%', outline:'none', display:'flex', alignItems:'center', justifyContent:'center'}}>
                    <div style={{margin:'0 10px'}}>
                        <AddIcon />
                    </div>
                    Item
                </button> */}
            </div>
        </div>
    )
}

MenuBlock.propTypes = {
    menu: PropTypes.object.isRequired
};

const mapStateToProps = state => ({
    menu: state.menu
})

export default connect(mapStateToProps, null)(MenuBlock);
