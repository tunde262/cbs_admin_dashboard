import React from 'react'
import PropTypes from 'prop-types'

const StoreHoursBlock = ({
    formData, 
    setFormData,
    onChangeHours
}) => {

    const {
        zone_status,
        open_hours
    } = formData;

    const switchZoneStatus = (value) => {
        setFormData({ ...formData, ['zone_status']: value });
    }
    const handle_CloseBtn_Click = (value) => {
        setFormData(prevFormData => ({
            ...prevFormData,
            open_hours: {
                ...prevFormData.open_hours,
                [value]: {
                    ...prevFormData.open_hours[value],
                    closed: !prevFormData.open_hours[value]?.closed
                }
            }
        }));
    };

    return (
        <div className="content-box" style={{padding:'1rem 10px', display:'flex', flexDirection:'column', alignItems:'flex-start', justifyContent:'center'}}>
            <div style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-start'}}>
                <p style={{color:'#808080', margin:'0 0 5px 5px'}}>Status:</p>
                <div onClick={() => switchZoneStatus('open with hours')} className="button-hover-class" style={{margin:'10px 0', display:'flex', justifyContent:'center', alignItems:'center'}}>
                    {zone_status === 'open with hours' ? (
                        <div style={{display:'flex', justifyContent:'center', alignItems:'center',height:'16px', width:'16px', border:'2px solid rgb(29, 155, 240)', padding:'2px', borderRadius:'50%', marginRight:'10px'}}>
                            <div style={{height:'100%', width:'100%', background:'rgb(29, 155, 240)', borderRadius:'50%'}}></div>
                        </div>
                    ) : (
                        <div style={{height:'19px', width:'19px', border:'2px solid #cecece', borderRadius:'50%', marginRight:'10px'}}></div>
                    )}                
                    
                    <p style={{margin:'0', fontSize:'1rem'}}>Open with hours</p>
                </div>
                <div onClick={() => switchZoneStatus('open with no hours')} className="button-hover-class" style={{margin:'10px 0', display:'flex', justifyContent:'center', alignItems:'center'}}>
                    {zone_status === 'open with no hours' ? (
                        <div style={{display:'flex', justifyContent:'center', alignItems:'center',height:'16px', width:'16px', border:'2px solid rgb(29, 155, 240)', padding:'2px', borderRadius:'50%', marginRight:'10px'}}>
                            <div style={{height:'100%', width:'100%', background:'rgb(29, 155, 240)', borderRadius:'50%'}}></div>
                        </div>
                    ) : (
                        <div style={{height:'19px', width:'19px', border:'2px solid #cecece', borderRadius:'50%', marginRight:'10px'}}></div>
                    )}
        
                    <p style={{margin:'0', fontSize:'1rem'}}>Open with no hours</p>
                </div>
                <div onClick={() => switchZoneStatus('temporarily closed')} className="button-hover-class" style={{margin:'10px 0', display:'flex', justifyContent:'center', alignItems:'center'}}>
                    {zone_status === 'temporarily closed' ? (
                        <div style={{display:'flex', justifyContent:'center', alignItems:'center',height:'16px', width:'16px', border:'2px solid rgb(29, 155, 240)', padding:'2px', borderRadius:'50%', marginRight:'10px'}}>
                            <div style={{height:'100%', width:'100%', background:'rgb(29, 155, 240)', borderRadius:'50%'}}></div>
                        </div>
                    ) : (
                        <div style={{height:'19px', width:'19px', border:'2px solid #cecece', borderRadius:'50%', marginRight:'10px'}}></div>
                    )}                
                    
                    <p style={{margin:'0', fontSize:'1rem'}}>Temporarily closed</p>
                </div>
                <div onClick={() => switchZoneStatus('permanently closed')} className="button-hover-class" style={{margin:'10px 0', display:'flex', justifyContent:'center', alignItems:'center'}}>
                    {zone_status === 'permanently closed' ? (
                        <div style={{display:'flex', justifyContent:'center', alignItems:'center',height:'16px', width:'16px', border:'2px solid rgb(29, 155, 240)', padding:'2px', borderRadius:'50%', marginRight:'10px'}}>
                            <div style={{height:'100%', width:'100%', background:'rgb(29, 155, 240)', borderRadius:'50%'}}></div>
                        </div>
                    ) : (
                        <div style={{height:'19px', width:'19px', border:'2px solid #cecece', borderRadius:'50%', marginRight:'10px'}}></div>
                    )}
        
                    <p style={{margin:'0', fontSize:'1rem'}}>Permanently closed</p>
                </div>
            </div>

            {zone_status === 'open with hours' && (
                <div style={{ marginTop: '16px', paddingTop: '16px', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', borderTop: '1px solid #e6ecf0', width: '100%'}}>
                    <p style={{color:'#808080', margin:'0 0 5px 5px'}}>Hours:</p>
                    <div style={{display: 'flex', width: '100%'}}>
                        <div style={{flex: 0.4, padding: '10px'}}>
                            <span>
                                Monday
                            </span>
                            <div onClick={() => handle_CloseBtn_Click('monday')} style={{margin:'10px 0', display:'flex', justifyContent:'flex-start', alignItems:'center', cursor: 'pointer'}}>
                                {open_hours.monday === undefined || open_hours.monday?.closed ? (
                                    <div style={{display:'flex', justifyContent:'center', alignItems:'center',height:'16px', width:'16px', border:'2px solid rgb(29, 155, 240)', padding:'2px', borderRadius:'50%', marginRight:'10px'}}>
                                        <div style={{height:'100%', width:'100%', background:'rgb(29, 155, 240)', borderRadius:'50%'}}></div>
                                    </div>
                                ) : (
                                    <div style={{height:'19px', width:'19px', border:'2px solid #cecece', borderRadius:'50%', marginRight:'10px'}}></div>
                                )}
                                
                                <p style={{margin:'0', fontSize:'1rem'}}>Closed</p>
                            </div>
                        </div>
                        {open_hours.monday !== undefined && !open_hours.monday?.closed && (
                            <div style={{flex: 0.6, gap: '10px', display: 'flex', alignItems: 'center', padding: '10px', boxSizing: 'border-box'}}>
                                <div style={{flex: 0.5}}>
                                    <div style={{width:'100%', display:'flex', flexDirection:'column', alignItems:'flex-start'}}>
                                        <p style={{color:'#808080', margin:'0 0 5px 5px'}}>Opens at:</p>
                                        <input
                                            type="string"
                                            name="open_time"
                                            className="input_line"
                                            value={open_hours.monday?.open_time}
                                            onChange={e => onChangeHours(e, 'monday', 'open_time')}
                                            style={{boxSizing: 'border-box', margin:'0', width:'100%', outline:'none', padding:'0 10px', height:'50px', background:'#fff', fontSize:'14px', border:'2px dashed #cecece', borderRadius:'5px'}}
                                        />
                                    </div>
                                </div>
                                <div style={{flex: 0.5}}>
                                    <div style={{width:'100%', display:'flex', flexDirection:'column', alignItems:'flex-start'}}>
                                        <p style={{color:'#808080', margin:'0 0 5px 5px'}}>Closes at:</p>
                                        <input
                                            type="string"
                                            name="close_time"
                                            className="input_line"
                                            value={open_hours.monday?.close_time}
                                            onChange={e => onChangeHours(e, 'monday', 'close_time')}
                                            style={{boxSizing: 'border-box', margin:'0', width:'100%', outline:'none', padding:'0 10px', height:'50px', background:'#fff', fontSize:'14px', border:'2px dashed #cecece', borderRadius:'5px'}}
                                        />
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                    <div style={{display: 'flex', width: '100%'}}>
                        <div style={{flex: 0.4, padding: '10px'}}>
                            <span>
                                Tuesday
                            </span>
                            <div onClick={() => handle_CloseBtn_Click('tuesday')} style={{margin:'10px 0', display:'flex', justifyContent:'flex-start', alignItems:'center', cursor: 'pointer'}}>
                                {open_hours.tuesday === undefined || open_hours.tuesday?.closed ? (
                                    <div style={{display:'flex', justifyContent:'center', alignItems:'center',height:'16px', width:'16px', border:'2px solid rgb(29, 155, 240)', padding:'2px', borderRadius:'50%', marginRight:'10px'}}>
                                        <div style={{height:'100%', width:'100%', background:'rgb(29, 155, 240)', borderRadius:'50%'}}></div>
                                    </div>
                                ) : (
                                    <div style={{height:'19px', width:'19px', border:'2px solid #cecece', borderRadius:'50%', marginRight:'10px'}}></div>
                                )}
                                
                                <p style={{margin:'0', fontSize:'1rem'}}>Closed</p>
                            </div>
                        </div>
                        {open_hours.tuesday !== undefined && !open_hours.tuesday?.closed && (
                            <div style={{flex: 0.6, gap: '10px', display: 'flex', alignItems: 'center', padding: '10px', boxSizing: 'border-box'}}>
                                <div style={{flex: 0.5}}>
                                    <div style={{width:'100%', display:'flex', flexDirection:'column', alignItems:'flex-start'}}>
                                        <p style={{color:'#808080', margin:'0 0 5px 5px'}}>Opens at:</p>
                                        <input
                                            type="string"
                                            name="open_time"
                                            className="input_line"
                                            value={open_hours.tuesday?.open_time}
                                            onChange={e => onChangeHours(e, 'tuesday', 'open_time')}
                                            style={{boxSizing: 'border-box', margin:'0', width:'100%', outline:'none', padding:'0 10px', height:'50px', background:'#fff', fontSize:'14px', border:'2px dashed #cecece', borderRadius:'5px'}}
                                        />
                                    </div>
                                </div>
                                <div style={{flex: 0.5}}>
                                    <div style={{width:'100%', display:'flex', flexDirection:'column', alignItems:'flex-start'}}>
                                        <p style={{color:'#808080', margin:'0 0 5px 5px'}}>Closes at:</p>
                                        <input
                                            type="string"
                                            name="close_time"
                                            className="input_line"
                                            value={open_hours.tuesday?.close_time}
                                            onChange={e => onChangeHours(e, 'tuesday', 'close_time')}
                                            style={{boxSizing: 'border-box', margin:'0', width:'100%', outline:'none', padding:'0 10px', height:'50px', background:'#fff', fontSize:'14px', border:'2px dashed #cecece', borderRadius:'5px'}}
                                        />
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                    <div style={{display: 'flex', width: '100%'}}>
                        <div style={{flex: 0.4, padding: '10px'}}>
                            <span>
                                Wednesday
                            </span>
                            <div onClick={() => handle_CloseBtn_Click('wednesday')} style={{margin:'10px 0', display:'flex', justifyContent:'flex-start', alignItems:'center', cursor: 'pointer'}}>
                                {open_hours.wednesday === undefined || open_hours.wednesday?.closed ? (
                                    <div style={{display:'flex', justifyContent:'center', alignItems:'center',height:'16px', width:'16px', border:'2px solid rgb(29, 155, 240)', padding:'2px', borderRadius:'50%', marginRight:'10px'}}>
                                        <div style={{height:'100%', width:'100%', background:'rgb(29, 155, 240)', borderRadius:'50%'}}></div>
                                    </div>
                                ) : (
                                    <div style={{height:'19px', width:'19px', border:'2px solid #cecece', borderRadius:'50%', marginRight:'10px'}}></div>
                                )}
                                
                                <p style={{margin:'0', fontSize:'1rem'}}>Closed</p>
                            </div>
                        </div>
                        {open_hours.wednesday !== undefined && !open_hours.wednesday?.closed && (
                            <div style={{flex: 0.6, gap: '10px', display: 'flex', alignItems: 'center', padding: '10px', boxSizing: 'border-box'}}>
                                <div style={{flex: 0.5}}>
                                    <div style={{width:'100%', display:'flex', flexDirection:'column', alignItems:'flex-start'}}>
                                        <p style={{color:'#808080', margin:'0 0 5px 5px'}}>Opens at:</p>
                                        <input
                                            type="string"
                                            name="open_time"
                                            className="input_line"
                                            value={open_hours.wednesday?.open_time}
                                            onChange={e => onChangeHours(e, 'wednesday', 'open_time')}
                                            style={{boxSizing: 'border-box', margin:'0', width:'100%', outline:'none', padding:'0 10px', height:'50px', background:'#fff', fontSize:'14px', border:'2px dashed #cecece', borderRadius:'5px'}}
                                        />
                                    </div>
                                </div>
                                <div style={{flex: 0.5}}>
                                    <div style={{width:'100%', display:'flex', flexDirection:'column', alignItems:'flex-start'}}>
                                        <p style={{color:'#808080', margin:'0 0 5px 5px'}}>Closes at:</p>
                                        <input
                                            type="string"
                                            name="close_time"
                                            className="input_line"
                                            value={open_hours.wednesday?.close_time}
                                            onChange={e => onChangeHours(e, 'wednesday', 'close_time')}
                                            style={{boxSizing: 'border-box', margin:'0', width:'100%', outline:'none', padding:'0 10px', height:'50px', background:'#fff', fontSize:'14px', border:'2px dashed #cecece', borderRadius:'5px'}}
                                        />
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                    <div style={{display: 'flex', width: '100%'}}>
                        <div style={{flex: 0.4, padding: '10px'}}>
                            <span>
                                Thursday
                            </span>
                            <div onClick={() => handle_CloseBtn_Click('thursday')} style={{margin:'10px 0', display:'flex', justifyContent:'flex-start', alignItems:'center', cursor: 'pointer'}}>
                                {open_hours.thursday === undefined || open_hours.thursday?.closed ? (
                                    <div style={{display:'flex', justifyContent:'center', alignItems:'center',height:'16px', width:'16px', border:'2px solid rgb(29, 155, 240)', padding:'2px', borderRadius:'50%', marginRight:'10px'}}>
                                        <div style={{height:'100%', width:'100%', background:'rgb(29, 155, 240)', borderRadius:'50%'}}></div>
                                    </div>
                                ) : (
                                    <div style={{height:'19px', width:'19px', border:'2px solid #cecece', borderRadius:'50%', marginRight:'10px'}}></div>
                                )}
                                
                                <p style={{margin:'0', fontSize:'1rem'}}>Closed</p>
                            </div>
                        </div>
                        {open_hours.thursday !== undefined && !open_hours.thursday?.closed && (
                            <div style={{flex: 0.6, gap: '10px', display: 'flex', alignItems: 'center', padding: '10px', boxSizing: 'border-box'}}>
                                <div style={{flex: 0.5}}>
                                    <div style={{width:'100%', display:'flex', flexDirection:'column', alignItems:'flex-start'}}>
                                        <p style={{color:'#808080', margin:'0 0 5px 5px'}}>Opens at:</p>
                                        <input
                                            type="string"
                                            name="open_time"
                                            className="input_line"
                                            value={open_hours.thursday?.open_time}
                                            onChange={e => onChangeHours(e, 'thursday', 'open_time')}
                                            style={{boxSizing: 'border-box', margin:'0', width:'100%', outline:'none', padding:'0 10px', height:'50px', background:'#fff', fontSize:'14px', border:'2px dashed #cecece', borderRadius:'5px'}}
                                        />
                                    </div>
                                </div>
                                <div style={{flex: 0.5}}>
                                    <div style={{width:'100%', display:'flex', flexDirection:'column', alignItems:'flex-start'}}>
                                        <p style={{color:'#808080', margin:'0 0 5px 5px'}}>Closes at:</p>
                                        <input
                                            type="string"
                                            name="close_time"
                                            className="input_line"
                                            value={open_hours.thursday?.close_time}
                                            onChange={e => onChangeHours(e, 'thursday', 'close_time')}
                                            style={{boxSizing: 'border-box', margin:'0', width:'100%', outline:'none', padding:'0 10px', height:'50px', background:'#fff', fontSize:'14px', border:'2px dashed #cecece', borderRadius:'5px'}}
                                        />
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                    <div style={{display: 'flex', width: '100%'}}>
                        <div style={{flex: 0.4, padding: '10px'}}>
                            <span>
                                Friday
                            </span>
                            <div onClick={() => handle_CloseBtn_Click('friday')} style={{margin:'10px 0', display:'flex', justifyContent:'flex-start', alignItems:'center', cursor: 'pointer'}}>
                                {open_hours.friday === undefined || open_hours.friday?.closed ? (
                                    <div style={{display:'flex', justifyContent:'center', alignItems:'center',height:'16px', width:'16px', border:'2px solid rgb(29, 155, 240)', padding:'2px', borderRadius:'50%', marginRight:'10px'}}>
                                        <div style={{height:'100%', width:'100%', background:'rgb(29, 155, 240)', borderRadius:'50%'}}></div>
                                    </div>
                                ) : (
                                    <div style={{height:'19px', width:'19px', border:'2px solid #cecece', borderRadius:'50%', marginRight:'10px'}}></div>
                                )}
                                
                                <p style={{margin:'0', fontSize:'1rem'}}>Closed</p>
                            </div>
                        </div>
                        {open_hours.friday !== undefined && !open_hours.friday?.closed && (
                            <div style={{flex: 0.6, gap: '10px', display: 'flex', alignItems: 'center', padding: '10px', boxSizing: 'border-box'}}>
                                <div style={{flex: 0.5}}>
                                    <div style={{width:'100%', display:'flex', flexDirection:'column', alignItems:'flex-start'}}>
                                        <p style={{color:'#808080', margin:'0 0 5px 5px'}}>Opens at:</p>
                                        <input
                                            type="string"
                                            name="price"
                                            className="input_line"
                                            value={open_hours.friday?.open_time}
                                            onChange={e => onChangeHours(e, 'friday', 'open_time')}
                                            style={{boxSizing: 'border-box', margin:'0', width:'100%', outline:'none', padding:'0 10px', height:'50px', background:'#fff', fontSize:'14px', border:'2px dashed #cecece', borderRadius:'5px'}}
                                        />
                                    </div>
                                </div>
                                <div style={{flex: 0.5}}>
                                    <div style={{width:'100%', display:'flex', flexDirection:'column', alignItems:'flex-start'}}>
                                        <p style={{color:'#808080', margin:'0 0 5px 5px'}}>Closes at:</p>
                                        <input
                                            type="string"
                                            name="close_time"
                                            className="input_line"
                                            value={open_hours.friday?.close_time}
                                            onChange={e => onChangeHours(e, 'friday', 'close_time')}
                                            style={{boxSizing: 'border-box', margin:'0', width:'100%', outline:'none', padding:'0 10px', height:'50px', background:'#fff', fontSize:'14px', border:'2px dashed #cecece', borderRadius:'5px'}}
                                        />
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                    <div style={{display: 'flex', width: '100%'}}>
                        <div style={{flex: 0.4, padding: '10px'}}>
                            <span>
                                Saturday
                            </span>
                            <div onClick={() => handle_CloseBtn_Click('saturday')} style={{margin:'10px 0', display:'flex', justifyContent:'flex-start', alignItems:'center', cursor: 'pointer'}}>
                                {open_hours.saturday === undefined || open_hours.saturday?.closed ? (
                                    <div style={{display:'flex', justifyContent:'center', alignItems:'center',height:'16px', width:'16px', border:'2px solid rgb(29, 155, 240)', padding:'2px', borderRadius:'50%', marginRight:'10px'}}>
                                        <div style={{height:'100%', width:'100%', background:'rgb(29, 155, 240)', borderRadius:'50%'}}></div>
                                    </div>
                                ) : (
                                    <div style={{height:'19px', width:'19px', border:'2px solid #cecece', borderRadius:'50%', marginRight:'10px'}}></div>
                                )}
                                
                                <p style={{margin:'0', fontSize:'1rem'}}>Closed</p>
                            </div>
                        </div>
                        {open_hours.saturday !== undefined && !open_hours.saturday?.closed && (
                            <div style={{flex: 0.6, gap: '10px', display: 'flex', alignItems: 'center', padding: '10px', boxSizing: 'border-box'}}>
                                <div style={{flex: 0.5}}>
                                    <div style={{width:'100%', display:'flex', flexDirection:'column', alignItems:'flex-start'}}>
                                        <p style={{color:'#808080', margin:'0 0 5px 5px'}}>Opens at:</p>
                                        <input
                                            type="string"
                                            name="open_time"
                                            className="input_line"
                                            value={open_hours.saturday?.open_time}
                                            onChange={e => onChangeHours(e, 'saturday', 'open_time')}
                                            style={{boxSizing: 'border-box', margin:'0', width:'100%', outline:'none', padding:'0 10px', height:'50px', background:'#fff', fontSize:'14px', border:'2px dashed #cecece', borderRadius:'5px'}}
                                        />
                                    </div>
                                </div>
                                <div style={{flex: 0.5}}>
                                    <div style={{width:'100%', display:'flex', flexDirection:'column', alignItems:'flex-start'}}>
                                        <p style={{color:'#808080', margin:'0 0 5px 5px'}}>Closes at:</p>
                                        <input
                                            type="string"
                                            name="close_time"
                                            className="input_line"
                                            value={open_hours.saturday?.close_time}
                                            onChange={e => onChangeHours(e, 'saturday', 'close_time')}
                                            style={{boxSizing: 'border-box', margin:'0', width:'100%', outline:'none', padding:'0 10px', height:'50px', background:'#fff', fontSize:'14px', border:'2px dashed #cecece', borderRadius:'5px'}}
                                        />
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                    <div style={{display: 'flex', width: '100%'}}>
                        <div style={{flex: 0.4, padding: '10px'}}>
                            <span>
                                Sunday
                            </span>
                            <div onClick={() => handle_CloseBtn_Click('sunday')} style={{margin:'10px 0', display:'flex', justifyContent:'flex-start', alignItems:'center', cursor: 'pointer'}}>
                                {open_hours.sunday === undefined || open_hours.sunday?.closed ? (
                                    <div style={{display:'flex', justifyContent:'center', alignItems:'center',height:'16px', width:'16px', border:'2px solid rgb(29, 155, 240)', padding:'2px', borderRadius:'50%', marginRight:'10px'}}>
                                        <div style={{height:'100%', width:'100%', background:'rgb(29, 155, 240)', borderRadius:'50%'}}></div>
                                    </div>
                                ) : (
                                    <div style={{height:'19px', width:'19px', border:'2px solid #cecece', borderRadius:'50%', marginRight:'10px'}}></div>
                                )}
                                
                                <p style={{margin:'0', fontSize:'1rem'}}>Closed</p>
                            </div>
                        </div>
                        {open_hours.sunday !== undefined && !open_hours.sunday?.closed && (
                            <div style={{flex: 0.6, gap: '10px', display: 'flex', alignItems: 'center', padding: '10px', boxSizing: 'border-box'}}>
                                <div style={{flex: 0.5}}>
                                    <div style={{width:'100%', display:'flex', flexDirection:'column', alignItems:'flex-start'}}>
                                        <p style={{color:'#808080', margin:'0 0 5px 5px'}}>Opens at:</p>
                                        <input
                                            type="string"
                                            name="open_time"
                                            className="input_line"
                                            value={open_hours.sunday?.open_time}
                                            onChange={e => onChangeHours(e, 'sunday', 'open_time')}
                                            style={{boxSizing: 'border-box', margin:'0', width:'100%', outline:'none', padding:'0 10px', height:'50px', background:'#fff', fontSize:'14px', border:'2px dashed #cecece', borderRadius:'5px'}}
                                        />
                                    </div>
                                </div>
                                <div style={{flex: 0.5}}>
                                    <div style={{width:'100%', display:'flex', flexDirection:'column', alignItems:'flex-start'}}>
                                        <p style={{color:'#808080', margin:'0 0 5px 5px'}}>Closes at:</p>
                                        <input
                                            type="string"
                                            name="close_time"
                                            className="input_line"
                                            value={open_hours.sunday?.close_time}
                                            onChange={e => onChangeHours(e, 'sunday', 'close_time')}
                                            style={{boxSizing: 'border-box', margin:'0', width:'100%', outline:'none', padding:'0 10px', height:'50px', background:'#fff', fontSize:'14px', border:'2px dashed #cecece', borderRadius:'5px'}}
                                        />
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    )
}

StoreHoursBlock.propTypes = {

}

export default StoreHoursBlock
