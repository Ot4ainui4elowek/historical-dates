import 'swiper/css'
import 'swiper/css/navigation'
import { HistoricalDates } from './components/HistoricalDates'
import { testDataHistory } from './data/dataHistory'
import './index.css'
import './styles/_bolirplate.css'

export const App = () => {
	return (
		<div className='App'>
			<HistoricalDates data={testDataHistory} />
		</div>
	)
}
