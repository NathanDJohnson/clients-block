<?php
/**
 * Plugin Name:       Clients Block
 * Description:       Standalone Gutenberg block for an infinite scrolling client logo marquee.
 * Version:           1.0.0
 * Requires at least: 6.6
 * Requires PHP:      8.0
 * Text Domain:       clients-block
 * License:           GPL-2.0-or-later
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'NJ_CLIENTS_BLOCK_DIR', plugin_dir_path( __FILE__ ) );

/**
 * Register the custom block category if not already registered.
 */
add_filter(
	'block_categories_all',
	static function ( array $categories ): array {
		foreach ( $categories as$category ) {
			if ( isset( $category['slug'] ) && 'nj-blocks' ===$category['slug'] ) {
				return $categories;
			}
		}

		$categories[] = array(
			'slug'  => 'nj-blocks',
			'title' => __( 'NJ Blocks', 'clients-block' ),
			'icon'  => null,
		);

		return $categories;
	}
);

/**
 * Register the Clients block from its compiled metadata.
 */
add_action(
	'init',
	static function () {
		foreach ( array( 'build/clients', 'build/clients/clients' ) as $rel_path ) {
			$build_dir = NJ_CLIENTS_BLOCK_DIR . $rel_path;
			if ( file_exists( $build_dir . '/block.json' ) && file_exists( $build_dir . '/index.asset.php' ) ) {
				register_block_type( $build_dir );
				return;
			}
		}
	}
);