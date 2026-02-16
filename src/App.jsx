import { useState, useMemo } from 'react'
import './styles.css'
import SimpleChart from './components/SimpleChart'
import { plaqueData } from './data/open-plaques-london-2023-11-10-filtered'
import YearRangeSelect from './components/YearRangeSelect'

function App() {

   const [yearRange, setYearRange] = useState({ min: 1870, max: 2020 })

  const binnedData = useMemo(() => {
    // Create bins for each year in the range
    if (!yearRange) return []

    // Calculate the number of bins based on the year range
    const binCount = yearRange.max - yearRange.min + 1

    // Create an empty array of bins initialized to zero to hold plaque counts
    const binsArray = new Array(binCount).fill(0)

    // Iterate over plaques and count them into the appropriate bins
    plaqueData.forEach(plaque => {
      // The year the plaque was erected is a string; convert to number
      const year = Number(plaque.erected)
      // Only count years within the specified range
      if (year >= yearRange.min && year <= yearRange.max) {
        // Increment the appropriate bin by 1, selecting the correct index by offsetting with min year
        binsArray[year - yearRange.min] += 1
      }
    })

    return binsArray

  }, [plaqueData, yearRange])

  const labels = useMemo(() => {
    if (!yearRange) return []
    const labelsArray = []
    for (let year = yearRange.min; year <= yearRange.max; year++) {
      labelsArray.push(year.toString())
    }
    return labelsArray
  }, [yearRange])

  const chartData = useMemo(() => {
    return {
      labels: labels,
      datasets: [
        {
          label: 'Number of Plaques Erected',
          data: binnedData,
          backgroundColor: 'rgba(75, 192, 192, 0.5)',
        },
      ],
    }
  }, [labels, binnedData])


  return (
     <>
      <div className="@container w-full h-screen bg-blue-50">
        <SimpleChart data={chartData} />
        <YearRangeSelect yearRange={yearRange} setYearRange={setYearRange} />
      </div>
    </>
  )
}

export default App
