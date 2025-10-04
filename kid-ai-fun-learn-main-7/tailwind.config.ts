
import type { Config } from "tailwindcss";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
declare const require: (id: string) => any;

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px'
			}
		},
		extend: {
			colors: {
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
				sidebar: {
					DEFAULT: 'hsl(var(--sidebar-background))',
					foreground: 'hsl(var(--sidebar-foreground))',
					primary: 'hsl(var(--sidebar-primary))',
					'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
					accent: 'hsl(var(--sidebar-accent))',
					'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
					border: 'hsl(var(--sidebar-border))',
					ring: 'hsl(var(--sidebar-ring))'
				},
				// Nouvelle palette enfantine magnifique ✨
				"kid-blue": "#4A90E2",        // Bleu océan magique
				"kid-green": "#7ED321",       // Vert prairie enchantée
				"kid-yellow": "#F5A623",      // Jaune soleil doré
				"kid-orange": "#FF6B35",      // Orange coucher de soleil
				"kid-purple": "#9013FE",      // Violet galaxie mystique
				"kid-pink": "#FF4081",        // Rose bonbon éclatant
				"kid-red": "#FF5722",         // Rouge cerise pétillant
				"kid-cyan": "#00BCD4",        // Cyan lagon tropical
				"kid-lime": "#CDDC39",        // Vert lime acidulé
				"kid-indigo": "#3F51B5",      // Indigo nuit étoilée
				"kid-teal": "#009688",        // Sarcelle forêt magique
				"kid-amber": "#FFC107",       // Ambre miel doré
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			keyframes: {
				'accordion-down': {
					from: {
						height: '0'
					},
					to: {
						height: 'var(--radix-accordion-content-height)'
					}
				},
				'accordion-up': {
					from: {
						height: 'var(--radix-accordion-content-height)'
					},
					to: {
						height: '0'
					}
				},
				'float': {
					'0%, 100%': { transform: 'translateY(0)' },
					'50%': { transform: 'translateY(-10px)' }
				},
				'wiggle': {
					'0%, 100%': { transform: 'rotate(-3deg)' },
					'50%': { transform: 'rotate(3deg)' }
				},
				'bounce-light': {
					'0%, 100%': { transform: 'translateY(0)' },
					'50%': { transform: 'translateY(-5px)' }
				}
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
				'float': 'float 4s ease-in-out infinite',
				'wiggle': 'wiggle 1.5s ease-in-out infinite',
				'bounce-light': 'bounce-light 2s ease-in-out infinite'
			},
			fontFamily: {
				'sans': ['Nunito', 'system-ui', 'sans-serif'],
				'heading': ['Fredoka One', 'Nunito', 'cursive'],
				'body': ['Nunito', 'system-ui', 'sans-serif']
			}
		}
	},
	plugins: [
		require("tailwindcss-animate")
	],
} satisfies Config;
