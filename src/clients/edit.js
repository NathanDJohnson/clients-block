import { __ } from '@wordpress/i18n';
import {
	InspectorControls,
	MediaPlaceholder,
	MediaUpload,
	MediaUploadCheck,
	useBlockProps,
} from '@wordpress/block-editor';
import {
	Button,
	PanelBody,
	RangeControl,
	TextControl,
	ToggleControl,
} from '@wordpress/components';

const getImageData = ( item ) => {
	const sizes = item?.sizes || {};
	const srcSet = Object.values( sizes )
		.filter( ( size ) => size?.url && size?.width )
		.map( ( size ) => `${ size.url } ${ size.width }w` )
		.join( ', ' );
	const displaySize = sizes.medium || sizes.large || sizes.full || item;

	return {
		id: item.id,
		url: displaySize?.url || item.url || '',
		alt: item.alt || '',
		width: displaySize?.width || item.width || undefined,
		height: displaySize?.height || item.height || undefined,
		srcset: srcSet || undefined,
	};
};

export default function Edit( { attributes, setAttributes, isSelected } ) {
	const {
		logos = [],
		logoWidth = 150,
		speedSecondsPerLogo = 2.5,
		paused = false,
	} = attributes;
	const repeatCount = Math.max(
		2,
		Math.ceil(
			3840 / Math.max( logoWidth * Math.max( logos.length, 1 ), 1 )
		)
	);
	const blockProps = useBlockProps( {
		className: `is-editor-preview${ paused ? ' is-paused' : '' }`,
		style: {
			'--logo-width': `${ logoWidth }px`,
			'--logo-count': logos.length,
			'--logo-speed': `${
				Math.max( logos.length, 1 ) * speedSecondsPerLogo
			}s`,
		},
	} );

	const updateLogo = ( index, patch ) => {
		const next = logos.map( ( item, i ) =>
			i === index ? { ...item, ...patch } : item
		);
		setAttributes( { logos: next } );
	};

	const removeLogo = ( index ) => {
		setAttributes( { logos: logos.filter( ( _, i ) => i !== index ) } );
	};

	const reorderLogo = ( from, to ) => {
		if ( to < 0 || to >= logos.length ) {
			return;
		}
		const next = [ ...logos ];
		const [ moved ] = next.splice( from, 1 );
		next.splice( to, 0, moved );
		setAttributes( { logos: next } );
	};

	const addFromGallery = ( mediaItems, replaceExisting = false ) => {
		const mapped = ( mediaItems || [] )
			.filter( ( item ) => item?.id )
			.map( ( item ) => {
				const image = getImageData( item );
				const existing = logos.find( ( logo ) => logo.id === item.id );
				return {
					...image,
					alt: existing?.alt || image.alt,
				};
			} );

		setAttributes( {
			logos: replaceExisting ? mapped : [ ...logos, ...mapped ],
		} );
	};

	let preview;

	if ( logos.length === 0 ) {
		preview = (
			<MediaUploadCheck>
				<MediaPlaceholder
					icon="groups"
					labels={ {
						title: __( 'Client Logos', 'clients-block' ),
						instructions: __(
							'Select one or more logos for the infinite marquee.',
							'clients-block'
						),
					} }
					accept="image/*"
					allowedTypes={ [ 'image' ] }
					multiple
					onSelect={ ( mediaItems ) =>
						addFromGallery( mediaItems, false )
					}
				/>
			</MediaUploadCheck>
		);
	} else if ( isSelected ) {
		preview = (
			<div className="clients-editor-list">
				{ logos.map( ( logo, index ) => (
					<div
						key={ `${ logo.id }-${ index }` }
						className="clients-editor-item"
					>
						<img
							src={ logo.url }
							alt=""
							width={ logo.width }
							height={ logo.height }
						/>
						<TextControl
							label={ __( 'Alt text', 'clients-block' ) }
							value={ logo.alt || '' }
							onChange={ ( alt ) => updateLogo( index, { alt } ) }
						/>
						<div className="clients-editor-actions">
							<MediaUploadCheck>
								<MediaUpload
									onSelect={ ( media ) => {
										const image = getImageData( media );
										updateLogo( index, {
											...image,
											alt: logo.alt || image.alt,
										} );
									} }
									allowedTypes={ [ 'image' ] }
									value={ logo.id }
									render={ ( { open } ) => (
										<Button
											variant="secondary"
											size="small"
											onClick={ open }
										>
											{ __( 'Replace', 'clients-block' ) }
										</Button>
									) }
								/>
							</MediaUploadCheck>
							<Button
								size="small"
								disabled={ index === 0 }
								onClick={ () =>
									reorderLogo( index, index - 1 )
								}
							>
								{ __( 'Up', 'clients-block' ) }
							</Button>
							<Button
								size="small"
								disabled={ index === logos.length - 1 }
								onClick={ () =>
									reorderLogo( index, index + 1 )
								}
							>
								{ __( 'Down', 'clients-block' ) }
							</Button>
							<Button
								isDestructive
								variant="tertiary"
								size="small"
								onClick={ () => removeLogo( index ) }
							>
								{ __( 'Remove', 'clients-block' ) }
							</Button>
						</div>
					</div>
				) ) }
				<MediaUploadCheck>
					<MediaUpload
						onSelect={ ( mediaItems ) =>
							addFromGallery( mediaItems, true )
						}
						allowedTypes={ [ 'image' ] }
						multiple
						gallery
						value={ logos.map( ( logo ) => logo.id ) }
						render={ ( { open } ) => (
							<Button variant="primary" onClick={ open }>
								{ __( 'Add / Manage Logos', 'clients-block' ) }
							</Button>
						) }
					/>
				</MediaUploadCheck>
			</div>
		);
	} else {
		preview = (
			<div className="clients-scroll-mask">
				<div className="clients-scroll-container">
					{ Array.from( { length: repeatCount }, ( _, pass ) =>
						logos.map( ( logo, index ) => (
							<div
								key={ `${ pass }-${ logo.id }-${ index }` }
								className="scroll-item"
								aria-hidden={ pass > 0 ? 'true' : undefined }
							>
								{ logo.url && (
									<img
										src={ logo.url }
										srcSet={ logo.srcset }
										width={ logo.width }
										height={ logo.height }
										alt={ pass === 0 ? logo.alt || '' : '' }
										loading="lazy"
										decoding="async"
									/>
								) }
							</div>
						) )
					) }
				</div>
			</div>
		);
	}

	return (
		<>
			<InspectorControls>
				<PanelBody
					title={ __( 'Scrolling Settings', 'clients-block' ) }
				>
					<RangeControl
						label={ __( 'Logo Width (px)', 'clients-block' ) }
						value={ logoWidth }
						onChange={ ( value ) =>
							setAttributes( { logoWidth: value ?? 150 } )
						}
						min={ 80 }
						max={ 300 }
						step={ 10 }
					/>
					<RangeControl
						label={ __( 'Seconds per Logo', 'clients-block' ) }
						value={ speedSecondsPerLogo }
						onChange={ ( value ) =>
							setAttributes( {
								speedSecondsPerLogo: value ?? 2.5,
							} )
						}
						min={ 1 }
						max={ 8 }
						step={ 0.5 }
					/>
					<ToggleControl
						label={ __( 'Pause marquee', 'clients-block' ) }
						checked={ paused }
						onChange={ ( value ) =>
							setAttributes( { paused: value } )
						}
					/>
				</PanelBody>
			</InspectorControls>

			<section { ...blockProps }>{ preview }</section>
		</>
	);
}