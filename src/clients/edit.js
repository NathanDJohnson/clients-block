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
} from '@wordpress/components';

export default function Edit( { attributes, setAttributes, isSelected } ) {
	const { logos = [], logoWidth = 150, speedSecondsPerLogo = 2.5 } = attributes;
	const blockProps = useBlockProps( {
		className: 'is-editor-preview',
		style: {
			'--logo-width': `${ logoWidth }px`,
			'--logo-count': logos.length,
			'--logo-speed': `${ Math.max( logos.length, 1 ) * speedSecondsPerLogo }s`,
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

	const moveLogo = ( from, to ) => {
		if ( to < 0 || to >= logos.length ) {
			return;
		}
		const next = [ ...logos ];
		const [ moved ] = next.splice( from, 1 );
		next.splice( to, 0, moved );
		setAttributes( { logos: next } );
	};

	const addFromGallery = ( mediaItems ) => {
		const mapped = ( mediaItems || [] )
			.filter( ( item ) => item?.id )
			.map( ( item ) => ( {
				id: item.id,
				url: item.sizes?.medium?.url || item.url || '',
				alt: item.alt || '',
			} ) );
		setAttributes( { logos: [ ...logos, ...mapped ] } );
	};

	return (
		<>
			<InspectorControls>
				<PanelBody title={ __( 'Scrolling Settings', 'clients-block' ) }>
					<RangeControl
						label={ __( 'Logo Width (px)', 'clients-block' ) }
						value={ logoWidth }
						onChange={ ( value ) => setAttributes( { logoWidth: value ?? 150 } ) }
						min={ 80 }
						max={ 300 }
						step={ 10 }
					/>
					<RangeControl
						label={ __( 'Seconds per Logo', 'clients-block' ) }
						value={ speedSecondsPerLogo }
						onChange={ ( value ) =>
							setAttributes( { speedSecondsPerLogo: value ?? 2.5 } )
						}
						min={ 1 }
						max={ 8 }
						step={ 0.5 }
					/>
				</PanelBody>
			</InspectorControls>

			<section { ...blockProps }>
				{ logos.length === 0 ? (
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
							onSelect={ addFromGallery }
						/>
					</MediaUploadCheck>
				) : isSelected ? (
					<div className="clients-editor-list">
						{ logos.map( ( logo, index ) => (
							<div key={ `${ logo.id }-${ index }` } className="clients-editor-item">
								<img src={ logo.url } alt="" />
								<TextControl
									label={ __( 'Alt text', 'clients-block' ) }
									value={ logo.alt || '' }
									onChange={ ( alt ) => updateLogo( index, { alt } ) }
								/>
								<div className="clients-editor-actions">
									<MediaUploadCheck>
										<MediaUpload
											onSelect={ ( media ) =>
												updateLogo( index, {
													id: media.id,
													url: media.sizes?.medium?.url || media.url || '',
													alt: logo.alt || media.alt || '',
												} )
											}
											allowedTypes={ [ 'image' ] }
											value={ logo.id }
											render={ ( { open } ) => (
												<Button variant="secondary" size="small" onClick={ open }>
													{ __( 'Replace', 'clients-block' ) }
												</Button>
											) }
										/>
									</MediaUploadCheck>
									<Button
										size="small"
										disabled={ index === 0 }
										onClick={ () => moveLogo( index, index - 1 ) }
									>
										{ __( 'Up', 'clients-block' ) }
									</Button>
									<Button
										size="small"
										disabled={ index === logos.length - 1 }
										onClick={ () => moveLogo( index, index + 1 ) }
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
								onSelect={ addFromGallery }
								allowedTypes={ [ 'image' ] }
								multiple
								gallery
								value={ logos.map( ( l ) => l.id ) }
								render={ ( { open } ) => (
									<Button variant="primary" onClick={ open }>
										{ __( 'Add / Manage Logos', 'clients-block' ) }
									</Button>
								) }
							/>
						</MediaUploadCheck>
					</div>
				) : (
					<div className="clients-scroll-mask">
						<div className="clients-scroll-container">
							{ [ 0, 1 ].map( ( pass ) =>
								logos.map( ( logo, index ) => (
									<div
										key={ `${ pass }-${ logo.id }-${ index }` }
										className="scroll-item"
										aria-hidden={ pass === 1 ? 'true' : undefined }
									>
										{ logo.url && (
											<img
												src={ logo.url }
												alt={ pass === 0 ? logo.alt || '' : '' }
												loading="eager"
												decoding="async"
											/>
										) }
									</div>
								) )
							) }
						</div>
					</div>
				) }
			</section>
		</>
	);
}